import { describe, expect, it } from "bun:test";
import { createHmac } from "node:crypto";
import { CutPro, CutProError, proxy, verifyWebhook, type Fetch, type Generation } from "./index";

type Sent = { method: string; url: URL; headers: Record<string, string>; body: string | FormData | undefined };

function mockFetch(replies: Array<[number, object]>) {
	const sent: Sent[] = [];
	const fetcher: Fetch = async (input, init) => {
		sent.push({
			method: init?.method ?? "GET",
			url: new URL(String(input)),
			headers: Object.fromEntries(new Headers(init?.headers)),
			body: init?.body instanceof FormData ? init.body : init?.body?.toString(),
		});
		const reply = replies.shift();
		if (!reply) throw new Error("unexpected request");
		return new Response(JSON.stringify(reply[1]), { status: reply[0], headers: { "Content-Type": "application/json" } });
	};
	return { fetcher, sent };
}

function generation(status: Generation["status"], extra: Partial<Generation> = {}): Generation {
	return {
		id: "741",
		kind: "video",
		status,
		model: "bytedance/seedance-2.5",
		model_name: "Seedance 2.5",
		mode: "text",
		resolution: "720p",
		seconds: 5,
		aspect_ratio: "16:9",
		voice: null,
		prompt: "a dog surfing",
		audio: true,
		voice_name: null,
		image_ids: [],
		audio_ids: [],
		video_id: null,
		seed: 1,
		credits_charged: 225,
		error_code: null,
		edit_id: null,
		output: status === "ready" ? { image_id: null, video_id: "9", audio_id: null, url: "https://files.example/v.mp4", thumbnail_url: null } : null,
		outputs: [],
		text: null,
		options: null,
		expected_seconds: 90,
		feedback: null,
		feedback_reason: null,
		refund_status: null,
		downloaded: false,
		removed: false,
		created_at: "2026-11-06T00:00:00.000Z",
		...extra,
	};
}

const QUOTE = { credits: 225, model: "bytedance/seedance-2.5", kind: "video", mode: "text", resolution: "720p", seconds: 5, aspect_ratio: "16:9", audio: true, warnings: [] };

describe("CutPro", () => {
	it("sends the key and filters on models.list", async () => {
		const { fetcher, sent } = mockFetch([[200, { models: [], presets: { video: [], image: [], speech: [] }, prompt_max: 2000, max_running: 5, improve_credits: 1 }]]);
		const client = new CutPro({ apiKey: "key", fetch: fetcher });
		await client.models.list({ kind: "video", endpoint: "generations" });
		expect(sent[0]?.url.toString()).toBe("https://api.cut.pro/api/v1/models?kind=video&endpoint=generations");
		expect(sent[0]?.headers["x-api-key"]).toBe("key");
		expect(sent[0]?.headers["user-agent"]).toBe(`cutpro-js/${(await import("../package.json")).version}`);
	});

	it("reads the public price list without a key", async () => {
		const { fetcher, sent } = mockFetch([[200, { updated_at: "x", credit: { usd: 0.0179, brl: 0.0599 }, models: [] }]]);
		const prices = await new CutPro({ apiKey: "key", fetch: fetcher }).models.prices();
		expect(sent[0]?.url.toString()).toBe("https://api.cut.pro/public/generations/models");
		expect(sent[0]?.headers["x-api-key"]).toBeUndefined();
		expect(prices.credit.brl).toBe(0.0599);
	});

	it("quotes, then creates with the quoted credits", async () => {
		const { fetcher, sent } = mockFetch([
			[200, QUOTE],
			[201, generation("processing")],
		]);
		const client = new CutPro({ apiKey: "key", fetch: fetcher });
		await client.generations.create(
			{ model: "bytedance/seedance-2.5", prompt: "a dog surfing", seconds: 5, webhook_url: "https://app.example/hook" },
			{ idempotencyKey: "abc" },
		);
		expect(sent[0]?.url.pathname).toBe("/api/v1/generations/quote");
		expect(JSON.parse(String(sent[0]?.body))).toEqual({ model: "bytedance/seedance-2.5", prompt: "a dog surfing", seconds: 5 });
		expect(sent[1]?.url.pathname).toBe("/api/v1/generations");
		expect(JSON.parse(String(sent[1]?.body))).toMatchObject({ credits: 225, webhook_url: "https://app.example/hook" });
		expect(sent[1]?.headers["idempotency-key"]).toBe("abc");
	});

	it("skips the quote when credits are given", async () => {
		const { fetcher, sent } = mockFetch([[201, generation("processing")]]);
		await new CutPro({ apiKey: "key", fetch: fetcher }).generations.create({ model: "bytedance/seedance-2.5", prompt: "x", credits: 225 });
		expect(sent).toHaveLength(1);
	});

	it("throws CutProError with code, status and extra", async () => {
		const { fetcher } = mockFetch([[409, { code: "PRICE_CHANGED", extra: { credits: 240 } }]]);
		const error = await new CutPro({ apiKey: "key", fetch: fetcher }).generations.create({ prompt: "x", credits: 225 }).catch((caught) => caught);
		expect(error).toBeInstanceOf(CutProError);
		expect(error).toMatchObject({ code: "PRICE_CHANGED", status: 409, extra: { credits: 240 } });
	});

	it("generate holds the create, then long-polls until ready", async () => {
		const { fetcher, sent } = mockFetch([
			[200, QUOTE],
			[201, generation("processing")],
			[200, generation("ready")],
		]);
		const result = await new CutPro({ apiKey: "key", fetch: fetcher }).generations.generate({ model: "bytedance/seedance-2.5", prompt: "x" }, { intervalMs: 0 });
		expect(sent[1]?.url.searchParams.get("wait")).toBe("60");
		expect(sent[2]?.url.pathname).toBe("/api/v1/generations/741");
		expect(sent[2]?.url.searchParams.get("wait")).toBe("60");
		expect(result.output?.url).toBe("https://files.example/v.mp4");
	});

	it("generate throws the error_code of a failed generation", async () => {
		const { fetcher } = mockFetch([
			[200, QUOTE],
			[201, generation("failed", { error_code: "SAFETY_BLOCKED" })],
		]);
		const error = await new CutPro({ apiKey: "key", fetch: fetcher }).generations.generate({ prompt: "x" }).catch((caught) => caught);
		expect(error).toMatchObject({ code: "SAFETY_BLOCKED", status: 0, extra: { id: "741" } });
	});

	it("wait gives up at the timeout", async () => {
		const { fetcher, sent } = mockFetch([[200, generation("processing")]]);
		const error = await new CutPro({ apiKey: "key", fetch: fetcher }).generations.wait("741", { timeoutMs: 500, intervalMs: 1000 }).catch((caught) => caught);
		expect(sent[0]?.url.searchParams.get("wait")).toBe("0");
		expect(error).toMatchObject({ code: "WAIT_TIMEOUT" });
	});

	it("uploads a file as multipart and a link as JSON", async () => {
		const { fetcher, sent } = mockFetch([
			[201, { id: "1", kind: "image", seconds: null }],
			[201, { id: "2", kind: "image", seconds: null }],
		]);
		const client = new CutPro({ apiKey: "key", workspaceId: "ws", fetch: fetcher });
		await client.media.upload(new Blob(["x"], { type: "image/png" }), { filename: "a.png" });
		await client.media.upload({ url: "https://img.example/a.png" });
		expect(sent[0]?.body).toBeInstanceOf(FormData);
		expect(sent[0]?.headers["content-type"]).toBeUndefined();
		expect(sent[0]?.headers["x-workspace-id"]).toBe("ws");
		expect(JSON.parse(String(sent[1]?.body))).toEqual({ url: "https://img.example/a.png" });
	});
});

describe("security", () => {
	it("refuses a plain http base url outside localhost", () => {
		expect(() => new CutPro({ apiKey: "k", baseURL: "http://example.com/api" })).toThrow("INSECURE_BASE_URL");
		expect(() => new CutPro({ apiKey: "k", baseURL: "http://localhost:3000/api" })).not.toThrow();
	});

	it("refuses a key and a missing proxy in a browser", () => {
		const scope = globalThis as { window?: unknown; document?: unknown };
		scope.window = { location: { origin: "https://app.example.com" } };
		scope.document = {};
		try {
			expect(() => new CutPro({ apiKey: "k", baseURL: "/api/cutpro" })).toThrow("API_KEY_IN_BROWSER");
			expect(() => new CutPro()).toThrow("PROXY_REQUIRED_IN_BROWSER");
			expect(() => new CutPro({ baseURL: "/api/cutpro" })).not.toThrow();
		} finally {
			delete scope.window;
			delete scope.document;
		}
	});

	it("retries a 503 and sends the same idempotency key", async () => {
		const { fetcher, sent } = mockFetch([
			[503, {}],
			[201, generation("processing")],
		]);
		const cutpro = new CutPro({ apiKey: "k", fetch: fetcher });
		await cutpro.generations.create({ model: "bytedance/seedance-2.5", prompt: "x", credits: 45 });
		expect(sent).toHaveLength(2);
		expect(sent[0]?.headers["idempotency-key"]).toBeTruthy();
		expect(sent[1]?.headers["idempotency-key"]).toBe(sent[0]?.headers["idempotency-key"] ?? "");
	});
});

describe("proxy", () => {
	const upstream = mockFetch;

	it("forwards an allowed call with the server key and drops the browser's headers", async () => {
		const { fetcher, sent } = upstream([[200, { credits: 45 }]]);
		const request = new Request("https://app.example.com/api/cutpro/generations/quote", {
			method: "POST",
			headers: { "Content-Type": "application/json", Cookie: "session=1", "X-Api-Key": "stolen" },
			body: "{}",
		});
		const response = await proxy(request, { apiKey: "server-key", prefix: "/api/cutpro", fetch: fetcher });
		expect(response.status).toBe(200);
		expect(sent[0]?.url.href).toBe("https://api.cut.pro/api/v1/generations/quote");
		expect(sent[0]?.headers["x-api-key"]).toBe("server-key");
		expect(sent[0]?.headers.cookie).toBeUndefined();
	});

	it("refuses paths outside the list and unauthorized callers", async () => {
		const { fetcher } = upstream([]);
		const balance = await proxy(new Request("https://app.example.com/api/cutpro/balance"), { apiKey: "k", prefix: "/api/cutpro", fetch: fetcher });
		expect(balance.status).toBe(404);
		const denied = await proxy(new Request("https://app.example.com/api/cutpro/models"), { apiKey: "k", prefix: "/api/cutpro", fetch: fetcher, authorize: () => false });
		expect(denied.status).toBe(401);
	});

	it("serves the public price list at /prices", async () => {
		const { fetcher, sent } = upstream([[200, { models: [] }]]);
		await proxy(new Request("https://app.example.com/api/cutpro/prices"), { apiKey: "k", prefix: "/api/cutpro", fetch: fetcher });
		expect(sent[0]?.url.href).toBe("https://api.cut.pro/public/generations/models");
	});
});

describe("verifyWebhook", () => {
	const secret = "whsec_test";
	const body = '{"type":"generation.ready"}';
	const sign = (t: number, payload = body) => `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex")}`;

	it("accepts a fresh signature of the exact body", async () => {
		expect(await verifyWebhook(body, sign(Math.floor(Date.now() / 1000)), secret)).toBe(true);
	});

	it("accepts either signature while a rotated secret is being swapped", async () => {
		const t = Math.floor(Date.now() / 1000);
		const other = "0".repeat(64);
		expect(await verifyWebhook(body, `${sign(t)},v1=${other}`, secret)).toBe(true);
		expect(await verifyWebhook(body, `t=${t},v1=${other},${sign(t).split(",")[1]}`, secret)).toBe(true);
		expect(await verifyWebhook(body, `t=${t},v1=${other},v1=${other}`, secret)).toBe(false);
	});

	it("refuses a changed body, an old timestamp and a missing header", async () => {
		const now = Math.floor(Date.now() / 1000);
		expect(await verifyWebhook(`${body} `, sign(now), secret)).toBe(false);
		expect(await verifyWebhook(body, sign(now - 600), secret)).toBe(false);
		expect(await verifyWebhook(body, null, secret)).toBe(false);
	});
});

describe("api", () => {
	const base = "https://api.cut.pro/api/v1";

	it("fills the path and sends the rest of a read in the query", async () => {
		const { fetcher, sent } = mockFetch([
			[200, { clips: [] }],
			[200, {}],
		]);
		const { api } = new CutPro({ apiKey: "key", fetch: fetcher });
		await api.listClips({ videoId: "1/2", submissionId: "s", limit: 5, sort: "rating" });
		await api.previewEdit({ edit_id: "e", at: [1, 2.5] });
		expect(sent.map((call) => call.url.href)).toEqual([`${base}/videos/1%2F2/submissions/s/clips?limit=5&sort=rating`, `${base}/edits/e/preview?at=1&at=2.5`]);
	});

	it("refuses a path that would reach another route", async () => {
		const { fetcher, sent } = mockFetch([]);
		const { api } = new CutPro({ apiKey: "key", fetch: fetcher });
		for (const videoId of ["", ".", ".."]) expect(() => api.deleteVideo({ videoId })).toThrow("PATH_PARAM_INVALID");
		expect(sent).toHaveLength(0);
	});

	it("never repeats a POST without an idempotency key", async () => {
		const { fetcher, sent } = mockFetch([[503, { code: "BUSY" }]]);
		const { api } = new CutPro({ apiKey: "key", fetch: fetcher });
		await expect(api.deleteVideos({ video_ids: ["1"] })).rejects.toThrow("503 BUSY");
		expect(sent.map(({ method, body }) => [method, body])).toEqual([["POST", '{"video_ids":["1"]}']]);
	});

	it("splits a generation into query, header and body", async () => {
		const { fetcher, sent } = mockFetch([[201, generation("processing")]]);
		await new CutPro({ apiKey: "key", fetch: fetcher }).api.createGeneration({ prompt: "a dog", credits: 9, wait: 30, idempotency_key: "abc" });
		expect(sent[0]?.url.search).toBe("?wait=30");
		expect(sent[0]?.headers["idempotency-key"]).toBe("abc");
		expect(sent[0]?.body).toBe('{"prompt":"a dog","credits":9}');
	});

	it("uploads a file as a form", async () => {
		const { fetcher, sent } = mockFetch([[200, {}]]);
		await new CutPro({ apiKey: "key", fetch: fetcher }).api.uploadPersonaShotPhoto({ id: "p", photo: new File(["PNG"], "shoe.png"), rights_confirmed: "true" });
		const form = sent[0]?.body;
		if (!(form instanceof FormData)) throw new Error("not a form");
		const photo = form.get("photo");
		expect(photo instanceof File && photo.name).toBe("shoe.png");
		expect(form.get("rights_confirmed")).toBe("true");
	});

	it("reads text and empty answers", async () => {
		const answer = (body: string | null, type: string) => new CutPro({ apiKey: "key", fetch: async () => new Response(body, { headers: { "Content-Type": type } }) }).api;
		expect(await answer("1\n00:00", "text/plain; charset=utf-8").downloadVideoSubtitles({ videoId: "1" })).toBe("1\n00:00");
		expect(await answer(null, "application/json").requestVideoQuality({ videoId: "1" })).toBeUndefined();
	});
});

describe("requests", () => {
	it("leave no listener or timer behind", async () => {
		const controller = new AbortController();
		let listeners = 0;
		const { signal } = controller;
		const add = signal.addEventListener.bind(signal);
		const remove = signal.removeEventListener.bind(signal);
		signal.addEventListener = (...args: Parameters<typeof add>) => {
			listeners++;
			add(...args);
		};
		signal.removeEventListener = (...args: Parameters<typeof remove>) => {
			listeners--;
			remove(...args);
		};
		const { fetcher } = mockFetch([
			[503, {}],
			[200, { models: [] }],
			[404, { code: "MODEL_UNAVAILABLE" }],
		]);
		const client = new CutPro({ apiKey: "key", fetch: fetcher });
		await client.models.list({}, { signal });
		await client.models.list({}, { signal }).catch(() => {});
		expect(listeners).toBe(0);
	});

	it("try again after a dropped connection, except a POST that could charge twice", async () => {
		let calls = 0;
		const fetcher: Fetch = async () => {
			if (++calls === 1) throw new TypeError("fetch failed");
			return Response.json({ videos: [] });
		};
		const client = new CutPro({ apiKey: "key", fetch: fetcher });
		await client.api.listVideos();
		expect(calls).toBe(2);
		calls = 0;
		expect(client.api.renderClip({ videoId: "1", submissionId: "2", clipId: "3" })).rejects.toThrow("fetch failed");
		expect(calls).toBe(1);
	});

	it("give up after the time limit", async () => {
		const fetcher: Fetch = (_input, init) => new Promise((_resolve, reject) => init?.signal?.addEventListener("abort", () => reject(init.signal?.reason)));
		expect(new CutPro({ apiKey: "key", fetch: fetcher, timeoutMs: 20 }).models.list()).rejects.toThrow("timed out");
	});
});

describe("streamed chat", () => {
	const chunk = (content: string) => `data: ${JSON.stringify({ choices: [{ index: 0, delta: { content } }] })}\n\n`;
	function streaming(parts: string[]) {
		const encoder = new TextEncoder();
		const state = { cancelled: false, body: "" };
		const fetcher: Fetch = async (_input, init) => {
			state.body = String(init?.body);
			init?.signal?.addEventListener("abort", () => {
				state.cancelled = true;
			});
			const body = new ReadableStream({
				pull(controller) {
					const part = parts.shift();
					if (part === undefined) controller.close();
					else controller.enqueue(encoder.encode(part));
				},
			});
			return new Response(body, { headers: { "Content-Type": "text/event-stream" } });
		};
		return { client: new CutPro({ apiKey: "key", fetch: fetcher }), state };
	}
	const read = async (client: CutPro) => {
		const said: string[] = [];
		for await (const event of client.api.streamChatCompletion({ model: "m", messages: [], top_p: 0.5 })) said.push(event.choices[0]?.delta.content ?? "");
		return said;
	};

	it("joins events cut in the middle", async () => {
		const whole = `${chunk("Boss")}${chunk(" down")}data: [DONE]\n\n`;
		const { client, state } = streaming([whole.slice(0, 20), whole.slice(20, 90), whole.slice(90)]);
		expect(await read(client)).toEqual(["Boss", " down"]);
		expect(JSON.parse(state.body)).toEqual({ model: "m", messages: [], top_p: 0.5, stream: true });
	});

	it("tells an answer that broke from one that ended", async () => {
		expect(read(streaming([chunk("Boss")]).client)).rejects.toThrow("STREAM_INTERRUPTED");
		expect(read(streaming([chunk("Boss"), 'data: {"error":{"code":"AI_UNAVAILABLE"}}\n\n']).client)).rejects.toThrow("AI_UNAVAILABLE");
	});

	it("lets the connection go when the reader stops", async () => {
		const { client, state } = streaming([chunk("Boss"), chunk(" down")]);
		for await (const _event of client.api.streamChatCompletion({ model: "m", messages: [] })) break;
		expect(state.cancelled).toBe(true);
	});
});

describe("limits", () => {
	it("stops a page that streams more than the proxy forwards", async () => {
		let sent = 0;
		const body = new ReadableStream({
			pull(controller) {
				sent += 256 * 1024;
				controller.enqueue(new Uint8Array(256 * 1024));
			},
		});
		const response = await proxy(new Request("https://site.example/generations", { method: "POST", body }), { apiKey: "key" });
		expect(response.status).toBe(413);
		expect(sent).toBeLessThan(3 * 1024 * 1024);
	});

	it("checks each webhook with the secret given, not the last one used", async () => {
		const t = Math.floor(Date.now() / 1000);
		const sign = (secret: string) => `t=${t},v1=${createHmac("sha256", secret).update(`${t}.{}`).digest("hex")}`;
		expect(await verifyWebhook("{}", sign("one"), "one")).toBe(true);
		expect(await verifyWebhook("{}", sign("two"), "two")).toBe(true);
		expect(await verifyWebhook("{}", sign("one"), "two")).toBe(false);
	});
});
