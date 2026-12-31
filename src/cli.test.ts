import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { COMMANDS } from "./commands";
import { Api } from "./api";

type Seen = { method: string; path: string; query: string; key: string | null; body: string };

let home: string;
let seen: Seen[] = [];
const uploaded = new Map<number, string>();
const server = Bun.serve({
	port: 0,
	async fetch(request) {
		const url = new URL(request.url);
		const body = await request.text();
		seen.push({ method: request.method, path: url.pathname, query: url.search, key: request.headers.get("x-api-key"), body });
		if (url.pathname.startsWith("/storage/")) {
			const part = Number(url.pathname.slice(9));
			// The first try of a part fails, as storage does now and then.
			if (!uploaded.has(part)) {
				uploaded.set(part, "");
				return new Response(null, { status: 503 });
			}
			uploaded.set(part, body);
			return new Response(null, { headers: { ETag: `"${part}"` } });
		}
		if (url.pathname === "/chat/completions") {
			const events = ["He ", "won\u001b[2J"].map((content) => `data: ${JSON.stringify({ choices: [{ index: 0, delta: { content } }] })}\n\n`);
			return new Response(`${events.join("")}data: [DONE]\n\n`, { headers: { "Content-Type": "text/event-stream" } });
		}
		if (url.pathname === "/videos/upload") {
			const part_urls = [1, 2, 3].map((part) => `${url.origin}/storage/${part}`);
			return Response.json({ mode: "multipart", video_id: "9", upload_id: "u", part_urls, part_size: 4, expires_in: 60 });
		}
		if (url.pathname === "/videos/404") return Response.json({ code: "VIDEO_NOT_FOUND" }, { status: 404 });
		if (url.pathname.endsWith("/subtitles")) return new Response("1\n00:00 hi\n", { headers: { "Content-Type": "text/plain" } });
		if (url.pathname === "/generations/quote") return Response.json({ credits: 225 });
		return Response.json({ ok: true });
	},
});

async function cutpro(args: string[], options: { key?: string; input?: string } = {}) {
	seen = [];
	const run = Bun.spawn([process.execPath, join(import.meta.dir, "cli.ts"), ...args], {
		env: { PATH: process.env.PATH, XDG_CONFIG_HOME: home, CUTPRO_BASE_URL: server.url.origin, ...(options.key === "" ? {} : { CUTPRO_API_KEY: options.key ?? "key" }) },
		stdin: new Blob([options.input ?? ""]),
		stdout: "pipe",
		stderr: "pipe",
	});
	const [out, err, code] = await Promise.all([new Response(run.stdout).text(), new Response(run.stderr).text(), run.exited]);
	return { out, err, code };
}

beforeAll(async () => {
	home = await mkdtemp(join(tmpdir(), "cutpro-cli-"));
});
afterAll(async () => {
	await server.stop(true);
	await rm(home, { recursive: true });
});

describe("cutpro", () => {
	it("has every route of the API", () => {
		const methods = Object.getOwnPropertyNames(Api.prototype).filter((name) => name !== "constructor" && !name.startsWith("stream"));
		expect(COMMANDS.map((command) => command.id).sort()).toEqual(methods.sort());
	});

	it("turns options into the request of the route", async () => {
		const list = await cutpro(["list-videos", "--limit", "5", "--search", "boss"]);
		expect(JSON.parse(list.out)).toEqual({ ok: true });
		expect(seen[0]).toMatchObject({ method: "GET", path: "/videos", key: "key" });
		expect(new URLSearchParams(seen[0]?.query).get("limit")).toBe("5");

		await cutpro(["delete-videos", "--video-ids", "1", "--video-ids", "2"]);
		expect(JSON.parse(seen[0]?.body ?? "")).toEqual({ video_ids: ["1", "2"] });

		await cutpro(["create-embeddings", "--data", "-"], { input: '{"model":"m","input":["a","b"],"user":"7"}' });
		expect(JSON.parse(seen[0]?.body ?? "")).toEqual({ model: "m", input: ["a", "b"], user: "7" });
	});

	it("prints text as it is and an API error as JSON", async () => {
		expect((await cutpro(["download-video-subtitles", "9"])).out).toBe("1\n00:00 hi\n");
		const missing = await cutpro(["get-video", "404"]);
		expect(missing.code).toBe(1);
		expect(missing.out).toBe("");
		expect(JSON.parse(missing.err)).toEqual({ code: "VIDEO_NOT_FOUND", status: 404 });
	});

	it("refuses a bad command before any request", async () => {
		for (const args of [
			["get-video"],
			["list-videos", "--limit", "many"],
			["list-videos", "--nope"],
			["nothing"],
			["create-embeddings", "--data", "{"],
			["get-video", "1", "2"],
		]) {
			const refused = await cutpro(args);
			expect({ args, code: refused.code, requests: seen.length }).toEqual({ args, code: 2, requests: 0 });
			expect(refused.err).not.toBe("");
		}
	});

	it("keeps the key in a file only the user reads", async () => {
		expect((await cutpro(["list-videos"], { key: "" })).err).toContain("cutpro login");
		expect((await cutpro(["login"], { key: "", input: "saved-key\n" })).code).toBe(0);
		const file = join(home, "cutpro", "key");
		expect((await stat(file)).mode & 0o777).toBe(0o600);
		expect(await readFile(file, "utf8")).toBe("saved-key\n");
		await cutpro(["list-videos"], { key: "" });
		expect(seen[0]?.key).toBe("saved-key");
		await cutpro(["logout"], { key: "" });
		expect((await cutpro(["list-videos"], { key: "" })).code).toBe(2);
	});

	it("uploads a big file in parts and joins them in order", async () => {
		const file = join(home, "boss.mp4");
		await writeFile(file, "aaaabbbbcc");
		const { code } = await cutpro(["upload", file, "--duration", "60", "--width", "1920", "--height", "1080"]);
		expect(code).toBe(0);
		expect([...uploaded].sort()).toEqual([
			[1, "aaaa"],
			[2, "bbbb"],
			[3, "cc"],
		]);
		const joined = seen.find((request) => request.path === "/videos/upload/multipart/complete");
		expect(JSON.parse(joined?.body ?? "").parts).toEqual([1, 2, 3].map((part) => ({ part_number: part, etag: `"${part}"` })));
		expect(JSON.parse(seen.at(-1)?.body ?? "")).toEqual({ video_id: "9", file_name: "boss.mp4", duration: 60, width: 1920, height: 1080 });
	});

	it("spends nothing above the limit given", async () => {
		const refused = await cutpro(["generate", "a boss", "--model", "auto", "--kind", "video", "--credits", "100"]);
		expect(JSON.parse(refused.err)).toEqual({ code: "PRICE_ABOVE_LIMIT", extra: { credits: 225 } });
		expect(seen.map((request) => request.path)).toEqual(["/generations/quote"]);
	});

	it("streams a chat answer", async () => {
		expect((await cutpro(["chat", "Who won?", "--model", "m"])).out).toStartWith("He won");
	});
});
