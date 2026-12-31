// node test/runtimes.mjs <runtime>...: node, bun, deno, workers or edge. The last three come from the npm packages `deno`, `workerd` and `edge-runtime`.
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const work = mkdtempSync(join(tmpdir(), "cutpro-runtimes-"));
const busy = new Set();
const server = createServer(async (request, response) => {
	const chunks = [];
	for await (const chunk of request) chunks.push(chunk);
	const { pathname, search } = new URL(request.url, "http://localhost");
	const json = (value, status = 200, headers = {}) => response.writeHead(status, { "Content-Type": "application/json", ...headers }).end(JSON.stringify(value));
	const echo = () =>
		json({ method: request.method, query: search, key: request.headers["x-api-key"], type: request.headers["content-type"], body: Buffer.concat(chunks).toString() });
	const event = (content) => `data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`;
	const routes = {
		"/echo": echo,
		"/generations/media": echo,
		"/busy": () => (busy.has(search) ? json({ ok: true }) : (busy.add(search), json({ code: "BUSY" }, 503, { "Retry-After": "0.01" }))),
		"/refused": () => json({ code: "INSUFFICIENT_CREDITS", extra: { credits: 5 } }, 402),
		"/moved": () => response.writeHead(302, { Location: "/echo" }).end(),
		"/silent": () => {},
		"/gzip": () => response.writeHead(200, { "Content-Type": "application/json", "Content-Encoding": "gzip" }).end(gzipSync('{"title":"ação"}')),
		"/chat/completions": () => {
			response.writeHead(200, { "Content-Type": "text/event-stream" }).write(event("aç"));
			setTimeout(() => response.end(`${event("ão")}data: [DONE]\n\n`), 20);
		},
	};
	(routes[pathname] ?? (() => json({ code: "NOT_FOUND" }, 404)))();
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const base = `http://127.0.0.1:${server.address().port}`;

async function output(command, args) {
	const child = spawn(command, args, { stdio: ["ignore", "pipe", "inherit"], timeout: 60_000 });
	let text = "";
	for await (const chunk of child.stdout) text += chunk;
	return text.trim();
}

function bundle(entry) {
	const out = join(work, entry);
	execFileSync("bun", ["build", here(entry), "--target", "browser", "--outfile", out], { stdio: ["ignore", "ignore", "inherit"] });
	return out;
}

async function workers() {
	const { default: binary } = createRequire(import.meta.url)("workerd");
	bundle("worker.mjs");
	// Both ends of what a project may have set: Node's modules came to Workers in between.
	const versions = ["2024-01-01", new Date(Date.now() - 30 * 86_400_000).toISOString().slice(0, 10)];
	const results = [];
	for (const version of versions) {
		const config = join(work, `${version}.capnp`);
		writeFileSync(
			config,
			`using Workerd = import "/workerd/workerd.capnp";
const config :Workerd.Config = (
	services = [(name = "main", worker = .main), (name = "internet", network = (allow = ["private", "local"]))],
	sockets = [(name = "http", address = "127.0.0.1:0", http = (), service = "main")]
);
const main :Workerd.Worker = (modules = [(name = "worker.mjs", esModule = embed "worker.mjs")], compatibilityDate = "${version}");
`,
		);
		const child = spawn(binary, ["serve", config, "--control-fd=3"], { stdio: ["ignore", "inherit", "inherit", "pipe"] });
		try {
			const [started] = await Promise.race([once(child.stdio[3], "data"), once(child, "exit").then(() => Promise.reject(new Error("workerd did not start")))]);
			const response = await fetch(`http://127.0.0.1:${JSON.parse(started.toString().split("\n")[0]).port}/?base=${encodeURIComponent(base)}`);
			results.push(await response.text());
		} finally {
			child.kill();
		}
	}
	return results.find((result) => !result.startsWith("passed")) ?? results[0];
}

const runtimes = {
	node: () => output(process.execPath, [here("main.mjs"), base]),
	bun: () => output("bun", [here("main.mjs"), base]),
	deno: () => output("npx", ["deno", "run", "--no-prompt", "--allow-net", here("main.mjs"), base]),
	workers,
	edge: async () => {
		const { EdgeRuntime } = await import("edge-runtime");
		return new EdgeRuntime({ initialCode: readFileSync(bundle("edge.mjs"), "utf8") }).evaluate(`check(${JSON.stringify(base)})`);
	},
};

for (const name of process.argv.slice(2)) {
	const result = await runtimes[name]().catch((error) => `FAILED ${error.message}`);
	console.log(`${name}: ${result}`);
	if (!result.startsWith("passed")) process.exitCode = 1;
}
server.closeAllConnections();
server.close();
