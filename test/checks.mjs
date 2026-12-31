// The same checks run inside every runtime the package promises: see runtimes.mjs.
export async function run({ CutPro, verifyWebhook, proxy }, baseURL) {
	const make = (options) => new CutPro({ apiKey: "key", baseURL, dangerouslyAllowBrowser: true, ...options });
	const cutpro = make({ timeoutMs: 5000 });
	const refused = async (call, matches) => {
		const error = await call.then(
			() => new Error("it was not refused"),
			(reason) => reason,
		);
		if (!matches(error)) throw error;
	};
	const same = (got, wanted) => {
		if (JSON.stringify(got) !== JSON.stringify(wanted)) throw new Error(`${JSON.stringify(got)} is not ${JSON.stringify(wanted)}`);
	};
	const checks = {
		read: async () => {
			const { query, key } = await cutpro.call("GET", "/echo", { search: "ação & 1" });
			same([query, key], ["?search=a%C3%A7%C3%A3o%20%26%201", "key"]);
		},
		write: async () => {
			const { method, type, body } = await cutpro.call("POST", "/echo", { title: "ação 🎬" });
			same([method, type, JSON.parse(body)], ["POST", "application/json", { title: "ação 🎬" }]);
		},
		remove: async () => same((await cutpro.call("DELETE", "/echo")).method, "DELETE"),
		retry: async () => same(await cutpro.call("GET", "/busy", { id: Math.random() }), { ok: true }),
		error: () => refused(cutpro.call("POST", "/refused"), (error) => error.code === "INSUFFICIENT_CREDITS" && error.status === 402 && error.extra.credits === 5),
		redirect: () => refused(cutpro.call("POST", "/moved"), (error) => error.name === "CutProError"),
		timeout: () => refused(make({ timeoutMs: 80 }).call("GET", "/silent"), (error) => error.name === "TimeoutError"),
		abort: () => {
			const own = new AbortController();
			setTimeout(() => own.abort(new Error("enough")), 30);
			return refused(cutpro.call("GET", "/silent", {}, { signal: own.signal }), (error) => error.message === "enough");
		},
		gzip: async () => same(await cutpro.call("GET", "/gzip"), { title: "ação" }),
		stream: async () => {
			let text = "";
			for await (const event of cutpro.api.streamChatCompletion({ model: "m", messages: [] })) text += event.choices[0].delta.content;
			same(text, "ação");
		},
		upload: async () => {
			const { type, body } = await cutpro.media.upload(new Blob(["PNG"], { type: "image/png" }), { filename: "a.png" });
			same([type.startsWith("multipart/form-data"), body.includes("PNG")], [true, true]);
		},
		webhook: async () => {
			const now = Math.floor(Date.now() / 1000);
			const encoder = new TextEncoder();
			const key = await crypto.subtle.importKey("raw", encoder.encode("secret"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
			const signed = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(`${now}.{}`)));
			const signature = `t=${now},v1=${Array.from(signed, (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
			same([await verifyWebhook("{}", signature, "secret"), await verifyWebhook("{ }", signature, "secret")], [true, false]);
		},
		// Only the address changes: the request still leaves through this runtime's own `fetch`.
		proxy: async () => {
			const through = (url, init) => fetch(`${baseURL}/echo${new URL(url).search}`, init);
			const response = await proxy(new Request("https://app.example/api/cutpro/models?kind=video"), { prefix: "/api/cutpro", apiKey: "server", fetch: through });
			const { query, key } = await response.json();
			same([response.status, query, key], [200, "?kind=video", "server"]);
		},
	};
	const failed = [];
	for (const [name, check] of Object.entries(checks)) await Promise.resolve(check()).catch((error) => failed.push(`${name}: ${error?.name} ${error?.message}`));
	return failed.length ? `FAILED ${failed.join(" | ")}` : `passed ${Object.keys(checks).length}`;
}
