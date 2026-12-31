// Runs on Node against the build: `bun test` goes through `fetch` and never reaches Node's own client.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { getEventListeners } from "node:events";
import { createServer } from "node:http";
import { after, before, test } from "node:test";
import { promisify } from "node:util";
import { gzipSync } from "node:zlib";
import { CutPro } from "../dist/index.js";

const JSON_TYPE = { "Content-Type": "application/json" };
const sockets = new Set();
let base = "";
let seen = [];
let answer = (_request, response) => response.end();

const server = createServer((request, response) => {
	const chunks = [];
	request.on("data", (chunk) => chunks.push(chunk));
	request.on("end", () => {
		seen.push({ method: request.method, url: request.url, headers: request.headers, body: Buffer.concat(chunks).toString() });
		sockets.add(request.socket);
		answer(request, response);
	});
});
before(async () => {
	await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
	base = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
	server.closeAllConnections();
	server.close();
});

function client(handler, options = {}) {
	seen = [];
	sockets.clear();
	answer = handler;
	return new CutPro({ apiKey: "key", baseURL: base, ...options });
}
const json = (value) => (_request, response) => response.writeHead(200, JSON_TYPE).end(JSON.stringify(value));

test("sends the request whole and reuses the connection", async () => {
	const cutpro = client(json({ id: "1" }));
	await cutpro.call("GET", "/videos/{id}", { id: "a/b", search: "ação & 50%", ids: [1, 2] });
	await cutpro.call("PATCH", "/videos/{id}", { id: "1", title: "ação 🎬" });
	await cutpro.call("DELETE", "/videos/{id}", { id: "1" });
	assert.equal(seen[0].url, "/videos/a%2Fb?search=a%C3%A7%C3%A3o%20%26%2050%25&ids=1&ids=2");
	assert.equal(seen[0].headers["x-api-key"], "key");
	assert.equal(seen[0].headers.host, base.slice(7));
	assert.deepEqual(JSON.parse(seen[1].body), { title: "ação 🎬" });
	assert.equal(seen[1].headers["content-length"], String(Buffer.byteLength(seen[1].body)));
	assert.equal(seen[1].headers["transfer-encoding"], undefined);
	assert.equal(sockets.size, 1);
});

test("reads an answer cut in the middle of a character", async () => {
	const bytes = Buffer.from(JSON.stringify({ title: "ação 🎬" }));
	const cutpro = client(async (_request, response) => {
		response.writeHead(200, JSON_TYPE);
		for (const byte of bytes) {
			response.write(Buffer.of(byte));
			await new Promise(setImmediate);
		}
		response.end();
	});
	assert.deepEqual(await cutpro.call("GET", "/a"), { title: "ação 🎬" });
});

test("inflates small and large answers and refuses a broken one", async () => {
	const large = Array.from({ length: 60_000 }, () => Math.random());
	for (const value of [{ a: 1 }, large]) {
		const cutpro = client((_request, response) => response.writeHead(200, { ...JSON_TYPE, "Content-Encoding": "gzip" }).end(gzipSync(JSON.stringify(value))));
		assert.deepEqual(await cutpro.call("GET", "/a"), value);
	}
	const broken = client((_request, response) => response.writeHead(200, { ...JSON_TYPE, "Content-Encoding": "gzip" }).end("not gzip"));
	await assert.rejects(broken.call("POST", "/a"), { code: "Z_DATA_ERROR" });
});

test("never takes a cut answer for a whole one", async () => {
	const cutpro = client((_request, response) => {
		response.writeHead(200, { ...JSON_TYPE, "Content-Length": "100" });
		response.write('{"id":"1"}');
		setTimeout(() => response.destroy(), 20);
	});
	await assert.rejects(cutpro.call("POST", "/a"), { code: "ECONNRESET" });
});

test("retries a read and never a POST", async () => {
	let left = 1;
	const flaky = (_request, response) => (left-- > 0 ? response.writeHead(503, { "Retry-After": "0.01" }).end("busy") : json({ ok: true })(_request, response));
	assert.deepEqual(await client(flaky).call("GET", "/a"), { ok: true });
	assert.equal(seen.length, 2);
	left = 1;
	await assert.rejects(client(flaky).call("POST", "/a"), { code: "UNEXPECTED_RESPONSE", status: 503 });
	assert.equal(seen.length, 1);
	left = 1;
	const dropped = (request, response) => (left-- > 0 ? request.socket.destroy() : json({ ok: true })(request, response));
	assert.deepEqual(await client(dropped).call("GET", "/a"), { ok: true });
});

test("a connection the server closed while idle does not fail the next call", async () => {
	const cutpro = client(json({ ok: true }));
	await cutpro.call("GET", "/a");
	for (const socket of sockets) socket.end();
	await new Promise((resolve) => setTimeout(resolve, 30));
	assert.deepEqual(await cutpro.call("POST", "/a"), { ok: true });
	assert.equal(sockets.size, 2);
});

test("errors carry the code, and a redirect is not followed", async () => {
	const refused = client((_request, response) => response.writeHead(402, JSON_TYPE).end('{"code":"INSUFFICIENT_CREDITS","extra":{"credits":5}}'));
	await assert.rejects(refused.call("POST", "/a"), { code: "INSUFFICIENT_CREDITS", status: 402, extra: { credits: 5 } });
	const moved = client((_request, response) => response.writeHead(302, { Location: "/b" }).end());
	await assert.rejects(moved.call("GET", "/a"), { status: 302 });
	assert.equal(seen.length, 1);
	assert.equal(await client((_request, response) => response.writeHead(204).end()).call("DELETE", "/a"), undefined);
});

test("times out before and during the answer, and closes the connection", async () => {
	for (const handler of [() => {}, (_request, response) => response.writeHead(200, JSON_TYPE).write("{")]) {
		const cutpro = client(handler, { timeoutMs: 60 });
		await assert.rejects(cutpro.call("GET", "/a"), { name: "TimeoutError" });
		await new Promise((resolve) => setTimeout(resolve, 20));
		assert.equal(seen.length, 1);
		for (const socket of sockets) assert.equal(socket.destroyed, true);
	}
});

test("an abort answers its own reason and leaves no listener", async () => {
	const own = new AbortController();
	const cutpro = client(json({ ok: true }));
	for (let index = 0; index < 20; index++) await cutpro.call("GET", "/a", {}, { signal: own.signal });
	assert.equal(getEventListeners(own.signal, "abort").length, 0);
	const waiting = client(() => own.abort(new Error("enough")));
	await assert.rejects(waiting.call("GET", "/a", {}, { signal: own.signal }), /enough/);
	await assert.rejects(waiting.call("GET", "/a", {}, { signal: own.signal }), /enough/);
	assert.equal(seen.length, 1);
	assert.equal(getEventListeners(own.signal, "abort").length, 0);
});

test("refuses a header that carries another one", async () => {
	const cutpro = client(json({}), { headers: { "X-Note": "a\r\nX-Api-Key: other" } });
	await assert.rejects(cutpro.call("POST", "/a"), { code: "ERR_INVALID_CHAR" });
	assert.equal(seen.length, 0);
});

test("a replaced fetch sees the request", async () => {
	const own = globalThis.fetch;
	globalThis.fetch = async () => Response.json({ mocked: true });
	try {
		assert.deepEqual(await client(json({})).call("GET", "/a"), { mocked: true });
	} finally {
		globalThis.fetch = own;
	}
	assert.equal(seen.length, 0);
});

test("an open connection does not hold the process", async () => {
	client(json({ ok: true }));
	const script = `import { CutPro } from ${JSON.stringify(new URL("../dist/index.js", import.meta.url).href)}; await new CutPro({ apiKey: "key", baseURL: "${base}" }).call("GET", "/a");`;
	const started = performance.now();
	await promisify(execFile)(process.execPath, ["--input-type=module", "-e", script]);
	assert.ok(performance.now() - started < 3000);
	assert.equal(seen.length, 1);
});
