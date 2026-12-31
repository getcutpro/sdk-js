import type { AspectRatio, GenerationErrorCode, GenerationKind, GenerationMode, GenerationStatus, ModelEndpoint, ModelKind, ModelUnit, Preset } from "./contract.js";
import { Api } from "./api.js";

const API_ORIGIN = "https://api.cut.pro";
const API_PATH = "/api/v1";
const PRICES_PATH = "/public/generations/models";
const MAX_SERVER_WAIT_SECONDS = 60;
const DEFAULT_WAIT_TIMEOUT_MS = 10 * 60 * 1000;
const DEFAULT_INTERVAL_MS = 1000;
// Keep this above the server's 60-second long-poll limit.
const DEFAULT_REQUEST_TIMEOUT_MS = 90 * 1000;
const MAX_RETRIES = 2;
const RETRY_BASE_MS = 500;
const RETRYABLE = new Set([408, 425, 429, 500, 502, 503, 504]);
// Keep uploads server-side because the proxy only forwards JSON.
const MAX_PROXY_BODY_BYTES = 1024 * 1024;
const USER_AGENT = "cutpro-js/0.6.1";
// Keep browser forwarding limited to model discovery and generation calls.
const PROXIED: readonly [string, RegExp][] = [
	["GET", /^\/models(\/featured)?$/],
	["GET", /^\/prices$/],
	["POST", /^\/generations(\/quote)?$/],
	["GET", /^\/generations\/[\w-]+$/],
];

export type Fetch = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;

export interface CutProOptions {
	/** Server side only. Defaults to the `CUTPRO_API_KEY` environment variable. Get one at https://cut.pro/studio/me/api-keys */
	apiKey?: string;
	/** Defaults to https://api.cut.pro/api/v1. In a browser, point it at your own `proxy()` route, such as `/api/cutpro`. */
	baseURL?: string;
	/** Only for a key that reaches more than one workspace. */
	workspaceId?: string;
	/** Per request, retries included. Defaults to 90 seconds. */
	timeoutMs?: number;
	fetch?: Fetch;
	headers?: Record<string, string>;
	/** Sends the key from a browser, where anyone can read it. Only for a key you are willing to lose. */
	dangerouslyAllowBrowser?: boolean;
}

export interface RequestOptions {
	signal?: AbortSignal;
	headers?: Record<string, string>;
}

export interface CreateOptions extends RequestOptions {
	/** Any unique string: the same key within 24 hours answers the first result and never charges twice. Generated when left out. */
	idempotencyKey?: string;
	/** Seconds the server holds the answer while the generation runs, up to 60. */
	wait?: number;
}

export interface WaitOptions extends RequestOptions {
	/** Pause between polls. Each poll is already held by the server for up to 60 seconds. */
	intervalMs?: number;
	timeoutMs?: number;
}

export type GenerateOptions = Omit<CreateOptions, "wait"> & WaitOptions;

export interface ProxyOptions {
	/** Defaults to the `CUTPRO_API_KEY` environment variable. */
	apiKey?: string;
	/** The path your route is mounted at, stripped before matching, such as `/api/cutpro`. */
	prefix?: string;
	/** Runs before anything is forwarded: return false to answer 401. This is where you check your own session, since every forwarded call spends your credits. */
	authorize?: (request: Request) => boolean | Promise<boolean>;
	fetch?: Fetch;
}

export class CutProError extends Error {
	readonly code: string;
	/** HTTP status, or 0 when the client raised it (`WAIT_TIMEOUT`, `API_KEY_IN_BROWSER`, `PROXY_REQUIRED_IN_BROWSER`, `INSECURE_BASE_URL`, or a generation that ended `failed`). */
	readonly status: number;
	readonly extra: Record<string, unknown> | undefined;

	constructor(code: string, status: number, extra?: Record<string, unknown>) {
		super(status ? `${status} ${code}` : code);
		this.name = "CutProError";
		this.code = code;
		this.status = status;
		this.extra = extra;
	}
}

type QueryValue = string | number | boolean | null | undefined | readonly (string | number)[];

/** Sends one operation of the contract: path fields fill the route, the rest goes in the query of a read and in the body of a write. */
export type ApiStream = <T>(method: string, path: string, params: object, options?: RequestOptions) => AsyncGenerator<T, void, undefined>;
export type ApiCall = <T>(method: string, path: string, params: object, options?: RequestOptions, inQuery?: readonly string[]) => Promise<T>;

interface Call extends RequestOptions {
	query?: Record<string, QueryValue>;
	body?: object | FormData;
	auth?: boolean;
	retry?: boolean;
}

/** What one attempt answered, whichever way it was sent. */
interface Reply {
	status: number;
	text: string;
	type: string | null | undefined;
	retryAfter: string | null | undefined;
}

type Send = (method: string, url: string, headers: Record<string, string>, body: string | undefined, stop: Stop) => Promise<Reply>;

/** Ends whatever a request is waiting for. `AbortSignal.timeout` and `AbortSignal.any` keep every finished request in memory until its timer fires. */
class Stop {
	readonly #timer: ReturnType<typeof setTimeout>;
	readonly #signal: AbortSignal | undefined;
	readonly #abort = () => this.#end(this.#signal?.reason);
	#listener: ((reason: unknown) => void) | undefined;
	#reason: unknown;
	ended = false;

	constructor(ms: number, signal?: AbortSignal) {
		this.#timer = setTimeout(() => this.#end(new DOMException("The request timed out", "TimeoutError")), ms);
		this.#signal = signal;
		if (signal?.aborted) this.#abort();
		else signal?.addEventListener("abort", this.#abort, { once: true });
	}

	#end(reason: unknown): void {
		this.ended = true;
		this.#reason = reason;
		this.#listener?.(reason);
	}

	/** A request waits for one thing at a time, so only the last listener is told. */
	listen(listener: (reason: unknown) => void): void {
		this.#listener = listener;
		if (this.ended) listener(this.#reason);
	}

	release(): void {
		clearTimeout(this.#timer);
		this.#signal?.removeEventListener("abort", this.#abort);
	}
}

const IDLE_SOCKET_MS = 30_000;
// Below this, starting a thread costs more than the decompression.
const INFLATE_INLINE_BYTES = 64 * 1024;
const nativeFetch = globalThis.fetch;

/** Node's own HTTP client, which costs less than half of its `fetch`. Undefined in every other runtime. */
function nodeSend(): Send | undefined {
	if (typeof process === "undefined" || typeof process.getBuiltinModule !== "function") return;
	// Bun, Deno and Workers also answer for `node:http`, on top of a `fetch` that is already the fast way there.
	if (typeof navigator !== "undefined" && !navigator.userAgent?.startsWith("Node.js/")) return;
	if ("Bun" in globalThis || "Deno" in globalThis || process.env.NODE_USE_ENV_PROXY || process.execArgv.includes("--use-env-proxy")) return;
	const http = process.getBuiltinModule("node:http");
	const https = process.getBuiltinModule("node:https");
	const zlib = process.getBuiltinModule("node:zlib");
	const pools = { "http:": new http.Agent({ keepAlive: true, timeout: IDLE_SOCKET_MS }), "https:": new https.Agent({ keepAlive: true, timeout: IDLE_SOCKET_MS }) };

	return (method, address, headers, body, stop) =>
		new Promise((resolve, reject) => {
			const url = new URL(address);
			// A flat list is written as it is, without a header object in between.
			const list = ["Host", url.host, "Accept-Encoding", "gzip"];
			for (const name in headers) list.push(name, headers[name] ?? "");
			if (body !== undefined || method !== "GET") list.push("Content-Length", String(body === undefined ? 0 : Buffer.byteLength(body)));
			const secure = url.protocol === "https:";
			const request = (secure ? https : http).request({
				agent: pools[secure ? "https:" : "http:"],
				host: url.hostname.replace(/^\[|\]$/g, ""),
				port: url.port || (secure ? 443 : 80),
				path: url.pathname + url.search,
				method,
				headers: list,
			});
			stop.listen((reason) => {
				reject(reason);
				request.destroy();
			});
			request.on("error", reject);
			request.on("response", (response) => {
				const chunks: Buffer[] = [];
				const finish = (raw: Buffer) =>
					resolve({
						status: response.statusCode ?? 0,
						text: raw.toString(),
						type: response.headers["content-type"],
						retryAfter: response.headers["retry-after"],
					});
				response.on("error", reject);
				response.on("data", (chunk: Buffer) => chunks.push(chunk));
				response.on("end", () => {
					const raw = chunks.length === 1 && chunks[0] ? chunks[0] : Buffer.concat(chunks);
					if (response.headers["content-encoding"] !== "gzip" || raw.length === 0) finish(raw);
					else if (raw.length > INFLATE_INLINE_BYTES) zlib.gunzip(raw, (error, inflated) => (error ? reject(error) : finish(inflated)));
					else {
						try {
							finish(zlib.gunzipSync(raw));
						} catch (error) {
							reject(error);
						}
					}
				});
			});
			request.end(body);
		});
}

let direct: Send | undefined | null = null;

/** The direct way, unless somebody replaced `fetch` or its dispatcher: a mock or a proxy has to see the request. */
function directSend(): Send | undefined {
	if (globalThis.fetch !== nativeFetch) return;
	const dispatcher: object | undefined = Reflect.get(globalThis, Symbol.for("undici.globalDispatcher.1"));
	if (dispatcher && dispatcher.constructor.name !== "Agent") return;
	if (direct === null) direct = nodeSend();
	return direct;
}

async function replyOf(response: Response): Promise<Reply> {
	return { status: response.status, text: await response.text(), type: response.headers.get("content-type"), retryAfter: response.headers.get("retry-after") };
}

const inBrowser = () => typeof window !== "undefined" && typeof document !== "undefined";
const envApiKey = () => (typeof process !== "undefined" ? process.env?.CUTPRO_API_KEY : undefined);

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) return reject(signal.reason);
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", abort);
			resolve();
		}, ms);
		const abort = () => {
			clearTimeout(timer);
			reject(signal?.reason);
		};
		signal?.addEventListener("abort", abort, { once: true });
	});
}

function resolveBase(baseURL: string): string {
	const base = new URL(baseURL, inBrowser() ? window.location.origin : undefined);
	const local = base.hostname === "localhost" || base.hostname === "127.0.0.1" || base.hostname === "[::1]";
	if (base.protocol !== "https:" && !(local && base.protocol === "http:")) throw new CutProError("INSECURE_BASE_URL", 0, { base_url: baseURL });
	return base.href.replace(/\/+$/, "");
}

function retryAfterMs(reply: Reply | undefined, attempt: number): number {
	const seconds = Number(reply?.retryAfter);
	return Number.isFinite(seconds) && seconds > 0 ? Math.min(seconds * 1000, 30_000) : RETRY_BASE_MS * 2 ** attempt;
}

function bodyOf(fields: Map<string, unknown>): object | FormData {
	if (![...fields.values()].some((value) => value instanceof Blob)) return Object.fromEntries(fields);
	const form = new FormData();
	for (const [name, value] of fields) {
		if (value instanceof File) form.append(name, value, value.name);
		else if (value instanceof Blob) form.append(name, value, "upload");
		else if (value !== undefined) form.append(name, String(value));
	}
	return form;
}

function readBody({ text, type }: Reply) {
	// A `Response` made without a type, as in a test or a proxy, says it is plain text even when it carries JSON.
	if (type?.startsWith("text/plain") && !text.startsWith("{")) return text;
	return text ? JSON.parse(text) : undefined;
}

export class CutPro {
	readonly models: Models;
	readonly generations: Generations;
	readonly media: MediaLibrary;
	/** Every route of the API, one method each: `cutpro.api.listVideos()`. Server side only, since `proxy()` forwards just generations. */
	readonly api: Api;
	readonly #apiKey: string | undefined;
	readonly #baseURL: string;
	readonly #direct: boolean;
	readonly #workspaceId: string | undefined;
	readonly #timeoutMs: number;
	readonly #fetch: Fetch | undefined;
	readonly #headers: Record<string, string>;

	constructor(options: CutProOptions = {}) {
		const browser = inBrowser();
		this.#apiKey = options.apiKey ?? (browser ? undefined : envApiKey());
		if (browser && !options.dangerouslyAllowBrowser) {
			if (this.#apiKey) throw new CutProError("API_KEY_IN_BROWSER", 0);
			// Keep the API key on the server because the API rejects cross-origin browser requests.
			if (options.baseURL === undefined) throw new CutProError("PROXY_REQUIRED_IN_BROWSER", 0);
		}
		this.#baseURL = resolveBase(options.baseURL ?? `${API_ORIGIN}${API_PATH}`);
		this.#direct = options.baseURL === undefined;
		this.#workspaceId = options.workspaceId;
		this.#timeoutMs = options.timeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
		this.#fetch = options.fetch;
		// Omit User-Agent in browsers to avoid a CORS preflight.
		this.#headers = browser ? (options.headers ?? {}) : { "User-Agent": USER_AGENT, ...options.headers };
		this.models = new Models(this);
		this.generations = new Generations(this);
		this.media = new MediaLibrary(this);
		this.api = new Api(
			(...call) => this.call(...call),
			(...call) => this.stream(...call),
		);
	}

	/** Any route by its path in the reference: `cutpro.call("GET", "/videos/{videoId}", { videoId })`. The methods of `api` do this with types. */
	async call<T>(method: string, path: string, params: object = {}, options?: RequestOptions, inQuery?: readonly string[]): Promise<T> {
		return this.request(method, ...this.#operation(method, path, params, options, inQuery));
	}

	/** Like `call()`, for a route that answers with server-sent events. */
	async *stream<T>(method: string, path: string, params: object = {}, options?: RequestOptions): AsyncGenerator<T, void, undefined> {
		yield* this.#events<T>(method, ...this.#operation(method, path, params, options));
	}

	#operation(method: string, path: string, params: object, options: RequestOptions = {}, inQuery: readonly string[] = []): [string, Call] {
		const fields = new Map(Object.entries(params));
		const take = (name: string) => {
			const value = fields.get(name);
			fields.delete(name);
			return value;
		};
		const route = path.replace(/\{(\w+)\}/g, (_, name: string) => {
			const value = String(take(name) ?? "");
			// A dot segment would resolve to another route.
			if (/^\.{0,2}$/.test(value)) throw new CutProError("PATH_PARAM_INVALID", 0, { param: name });
			return encodeURIComponent(value);
		});
		const idempotencyKey = take("idempotency_key");
		const headers = idempotencyKey ? { ...options.headers, "Idempotency-Key": String(idempotencyKey) } : options.headers;
		if (method === "GET" || method === "DELETE") return [route, { ...options, headers, query: Object.fromEntries(fields) }];

		const query = Object.fromEntries(inQuery.map((name) => [name, take(name)]));
		// Repeating a POST that may have gone through could publish or charge twice.
		const retry = method !== "POST" || idempotencyKey !== undefined;
		return [route, { ...options, headers, query, body: bodyOf(fields), retry }];
	}

	#prepare(path: string, call: Call): [string, Record<string, string>, string | FormData | undefined] {
		// Route public prices outside the versioned API prefix.
		let url = path === "/prices" && this.#direct ? `${API_ORIGIN}${PRICES_PATH}` : `${this.#baseURL}${path}`;
		let separator = path.includes("?") ? "&" : "?";
		for (const key in call.query) {
			const value = call.query[key];
			if (value === undefined || value === null) continue;
			for (const item of Array.isArray(value) ? value : [value]) {
				url += `${separator}${encodeURIComponent(key)}=${encodeURIComponent(item)}`;
				separator = "&";
			}
		}

		const headers: Record<string, string> = { Accept: "application/json", ...this.#headers, ...call.headers };
		if (call.auth !== false && this.#apiKey) headers["X-Api-Key"] = this.#apiKey;
		if (call.auth !== false && this.#workspaceId) headers["X-Workspace-Id"] = this.#workspaceId;
		if (!call.body || call.body instanceof FormData) return [url, headers, call.body];
		headers["Content-Type"] = "application/json";
		return [url, headers, JSON.stringify(call.body)];
	}

	async request<T>(method: string, path: string, call: Call = {}): Promise<T> {
		const [url, headers, body] = this.#prepare(path, call);
		const direct = this.#fetch || body instanceof FormData ? undefined : directSend();
		const stop = new Stop(this.#timeoutMs, call.signal);
		const retries = call.retry === false ? 0 : MAX_RETRIES;
		try {
			for (let attempt = 0; ; attempt++) {
				const left = attempt < retries;
				const sent = direct && !(body instanceof FormData) ? direct(method, url, headers, body, stop) : this.#fetched(method, url, headers, body, stop);
				const reply = await sent.catch((error: unknown): undefined => {
					if (!left || stop.ended) throw error;
				});
				if (reply && reply.status >= 200 && reply.status < 300) return readBody(reply);
				if (reply && !(left && RETRYABLE.has(reply.status))) throw errorOf(reply);
				await new Promise<void>((resolve, reject) => {
					const timer = setTimeout(resolve, retryAfterMs(reply, attempt));
					stop.listen((reason) => {
						clearTimeout(timer);
						reject(reason);
					});
				});
			}
		} finally {
			stop.release();
		}
	}

	async #fetched(method: string, url: string, headers: Record<string, string>, body: string | FormData | undefined, stop: Stop): Promise<Reply> {
		const controller = new AbortController();
		stop.listen((reason) => controller.abort(reason));
		return replyOf(await (this.#fetch ?? fetch)(url, { method, headers, body, redirect: "manual", signal: controller.signal }));
	}

	async *#events<T>(method: string, path: string, call: Call): AsyncGenerator<T, void, undefined> {
		const [url, headers, body] = this.#prepare(path, { ...call, headers: { ...call.headers, Accept: "text/event-stream" } });
		const controller = new AbortController();
		const abort = () => controller.abort(call.signal?.reason);
		if (call.signal?.aborted) abort();
		call.signal?.addEventListener("abort", abort, { once: true });
		// The limit is on each silence, not on the whole answer nor on the time the caller takes with an event.
		const within = async <R>(work: Promise<R>): Promise<R> => {
			const timer = setTimeout(() => controller.abort(new DOMException("The request timed out", "TimeoutError")), this.#timeoutMs);
			return work.finally(() => clearTimeout(timer));
		};
		let ended = false;
		try {
			const response = await within((this.#fetch ?? fetch)(url, { method, headers, body, redirect: "manual", signal: controller.signal }));
			if (!response.ok) throw errorOf(await replyOf(response));
			if (!response.body) throw new CutProError("STREAM_INTERRUPTED", 0);
			const reader = response.body.getReader();
			const decoder = new TextDecoder();
			let pending = "";
			for (let part = await within(reader.read()); !part.done; part = await within(reader.read())) {
				const lines = (pending + decoder.decode(part.value, { stream: true })).split("\n");
				pending = lines.pop() ?? "";
				for (const line of lines) {
					const data = line.startsWith("data:") ? line.slice(5).trim() : "";
					if (data === "[DONE]") ended = true;
					if (!data || ended) continue;
					const event = JSON.parse(data);
					if (event.error) throw new CutProError(event.error.code ?? "AI_UNAVAILABLE", 0);
					yield event;
				}
			}
			if (!ended && pending.slice(5).trim() !== "[DONE]") throw new CutProError("STREAM_INTERRUPTED", 0);
		} finally {
			call.signal?.removeEventListener("abort", abort);
			// A caller that stops halfway lets the connection go.
			controller.abort();
		}
	}
}

function errorOf({ status, text }: Reply): CutProError {
	try {
		const payload: { code?: unknown; extra?: Record<string, unknown> } | null = JSON.parse(text);
		if (typeof payload?.code === "string") return new CutProError(payload.code, status, payload.extra);
	} catch {
		// A page of a proxy in between is not JSON.
	}
	return new CutProError("UNEXPECTED_RESPONSE", status);
}

class Models {
	readonly #client: CutPro;
	constructor(client: CutPro) {
		this.#client = client;
	}

	/** Every model with its modes, resolutions, seconds, voices and prices in credits, dollars and reais. */
	list(filter: ModelFilter = {}, options: RequestOptions = {}): Promise<ModelList> {
		return this.#client.request("GET", "/models", { ...options, query: { ...filter } });
	}

	/** Only the strongest models of each kind. */
	featured(filter: ModelFilter = {}, options: RequestOptions = {}): Promise<ModelList> {
		return this.#client.request("GET", "/models/featured", { ...options, query: { ...filter } });
	}

	/** Public price list of the image, video and voice models in credits, dollars and reais. Needs no key. */
	prices(options: RequestOptions = {}): Promise<PriceList> {
		return this.#client.request("GET", "/prices", { ...options, auth: false });
	}
}

class Generations {
	readonly #client: CutPro;
	constructor(client: CutPro) {
		this.#client = client;
	}

	/** The exact total of a request, in credits. Free, generates nothing. */
	quote(request: GenerationRequest, options: RequestOptions = {}): Promise<Quote> {
		return this.#client.request("POST", "/generations/quote", { ...options, body: request });
	}

	/** Starts a generation. Without `credits`, it quotes first and agrees to that total. Safe to retry: the idempotency key never charges twice. */
	async create(request: CreateGenerationRequest, options: CreateOptions = {}): Promise<Generation> {
		const { credits, webhook_url, ...quoted } = request;
		const total = credits ?? (await this.quote(quoted, options)).credits;
		return this.#client.request("POST", "/generations", {
			signal: options.signal,
			headers: { ...options.headers, "Idempotency-Key": options.idempotencyKey ?? crypto.randomUUID() },
			query: { wait: options.wait },
			body: { ...quoted, credits: total, webhook_url },
		});
	}

	get(id: string, options: RequestOptions & { wait?: number } = {}): Promise<Generation> {
		return this.#client.request("GET", `/generations/${encodeURIComponent(id)}`, { ...options, query: { wait: options.wait } });
	}

	/** Polls until the generation is `ready` or `failed` and returns it either way. */
	async wait(id: string, options: WaitOptions = {}): Promise<Generation> {
		const { intervalMs = DEFAULT_INTERVAL_MS, timeoutMs = DEFAULT_WAIT_TIMEOUT_MS, ...request } = options;
		const deadline = Date.now() + timeoutMs;
		for (;;) {
			const seconds = Math.min(MAX_SERVER_WAIT_SECONDS, Math.max(0, Math.floor((deadline - Date.now()) / 1000)));
			const generation = await this.get(id, { ...request, wait: seconds });
			if (generation.status !== "processing") return generation;
			if (Date.now() + intervalMs >= deadline) throw new CutProError("WAIT_TIMEOUT", 0, { id });
			await sleep(intervalMs, request.signal);
		}
	}

	/** Quotes, creates and waits. Throws `CutProError` with the generation's `error_code` when it fails. */
	async generate(request: CreateGenerationRequest, options: GenerateOptions = {}): Promise<Generation> {
		const { intervalMs, timeoutMs = DEFAULT_WAIT_TIMEOUT_MS, ...create } = options;
		const started = await this.create(request, { ...create, wait: Math.min(MAX_SERVER_WAIT_SECONDS, Math.floor(timeoutMs / 1000)) });
		const generation = started.status === "processing" ? await this.wait(started.id, { signal: options.signal, headers: options.headers, intervalMs, timeoutMs }) : started;
		if (generation.status === "failed") throw new CutProError(generation.error_code ?? "GENERATION_FAILED", 0, { id: generation.id });
		return generation;
	}

	/** The secret that signs this key's webhooks, for `verifyWebhook()`. Keep it on the server. */
	webhookSecret(options: RequestOptions = {}): Promise<{ secret: string }> {
		return this.#client.request("GET", "/generations/webhook-secret", options);
	}

	/** Full quality link, valid for 6 hours. After downloading, the credits can no longer be asked back. */
	download(id: string, options: RequestOptions = {}): Promise<{ url: string }> {
		return this.#client.request("GET", `/generations/${encodeURIComponent(id)}/download`, options);
	}
}

class MediaLibrary {
	readonly #client: CutPro;
	constructor(client: CutPro) {
		this.#client = client;
	}

	/** Uploads an image, video or sound (up to 100 MB), or reads one from a public link, for `image_ids`, `audio_ids` or `video_id`. */
	upload(input: Blob | { url: string }, options: RequestOptions & { filename?: string } = {}): Promise<Media> {
		const { filename, ...request } = options;
		if (!(input instanceof Blob)) return this.#client.request("POST", "/generations/media", { ...request, body: { url: input.url } });
		const form = new FormData();
		form.append("file", input, filename ?? "upload");
		return this.#client.request("POST", "/generations/media", { ...request, body: form, retry: false });
	}
}

const WEBHOOK_TOLERANCE_SECONDS = 300;

/** True when `CutPro-Signature` signs this exact raw body with your secret and is under five minutes old. Pass the body before any `JSON.parse`. */
export async function verifyWebhook(rawBody: string, signature: string | null, secret: string, toleranceSeconds = WEBHOOK_TOLERANCE_SECONDS): Promise<boolean> {
	const parts = (signature ?? "").split(",").map((part) => ({ name: part.slice(0, part.indexOf("=")), value: part.slice(part.indexOf("=") + 1) }));
	const t = Number(parts.find((part) => part.name === "t")?.value);
	// After a secret is rotated, both sign for a day.
	const candidates = parts.flatMap((part) => (part.name === "v1" && /^[0-9a-f]{64}$/.test(part.value) ? [part.value] : []));
	if (!Number.isFinite(t) || Math.abs(Date.now() / 1000 - t) > toleranceSeconds || candidates.length === 0) return false;
	const key = await hmacKey(secret);
	const signed = encoder.encode(`${t}.${rawBody}`);
	const matches = await Promise.all(candidates.map((candidate) => crypto.subtle.verify("HMAC", key, bytesOfHex(candidate), signed)));
	return matches.includes(true);
}

const encoder = new TextEncoder();
let lastKey: { secret: string; key: Promise<CryptoKey> } | undefined;

// A server checks every webhook with the same secret, and importing it costs more than the check.
function hmacKey(secret: string): Promise<CryptoKey> {
	if (lastKey?.secret !== secret) lastKey = { secret, key: crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]) };
	return lastKey.key;
}

function bytesOfHex(hex: string): Uint8Array<ArrayBuffer> {
	const bytes = new Uint8Array(hex.length / 2);
	for (let index = 0; index < bytes.length; index++) bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
	return bytes;
}

// Stops at the limit instead of holding whatever the page sends.
async function readLimited(request: Request, limit: number): Promise<Uint8Array<ArrayBuffer> | null> {
	if (Number(request.headers.get("content-length")) > limit) return null;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const reader = request.body?.getReader();
	for (let part = await reader?.read(); part && !part.done; part = await reader?.read()) {
		size += part.value.byteLength;
		if (size > limit) {
			await reader?.cancel();
			return null;
		}
		chunks.push(part.value);
	}
	const body = new Uint8Array(size);
	let offset = 0;
	for (const chunk of chunks) {
		body.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return body;
}

/** Server route for forwarding allowlisted browser requests without exposing the API key. */
export async function proxy(request: Request, options: ProxyOptions = {}): Promise<Response> {
	const apiKey = options.apiKey ?? envApiKey();
	if (!apiKey) return Response.json({ code: "API_KEY_MISSING" }, { status: 500 });
	const url = new URL(request.url);
	const prefix = options.prefix?.replace(/\/+$/, "") ?? "";
	const path = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) || "/" : "";
	if (!PROXIED.some(([method, pattern]) => method === request.method && pattern.test(path))) return Response.json({ code: "NOT_FOUND" }, { status: 404 });
	if (options.authorize && !(await options.authorize(request))) return Response.json({ code: "UNAUTHORIZED" }, { status: 401 });
	const body = request.method === "GET" ? undefined : await readLimited(request, MAX_PROXY_BODY_BYTES);
	if (body === null) return Response.json({ code: "PAYLOAD_TOO_LARGE" }, { status: 413 });

	const target = path === "/prices" ? new URL(PRICES_PATH, API_ORIGIN) : new URL(`${API_PATH}${path}`, API_ORIGIN);
	target.search = url.search;
	const headers = new Headers({ Accept: "application/json", "X-Api-Key": apiKey, "User-Agent": `${USER_AGENT} proxy` });
	for (const name of ["content-type", "idempotency-key"]) {
		const value = request.headers.get(name);
		if (value) headers.set(name, value);
	}
	const upstream = await (options.fetch ?? fetch)(target, { method: request.method, headers, body, redirect: "manual", signal: request.signal });
	return new Response(upstream.body, {
		status: upstream.status,
		headers: { "Content-Type": upstream.headers.get("content-type") ?? "application/json", "Cache-Control": "no-store" },
	});
}

export type * from "./api.js";
export type * from "./contract.js";

export type OptionValue = string | number | boolean | string[];

export interface GenerationRequest {
	/** `image`, `video` or `speech`; needed when `model` is left out or `auto`. */
	kind?: "image" | "video" | "speech";
	/** A model `id` from `models.list()`, such as `bytedance/seedance-2.5`, or `auto`. */
	model?: string;
	preset?: Preset;
	mode?: GenerationMode;
	/** One of the model's `resolutions`, such as `720p`. */
	resolution?: string;
	/** What to make, in any language, or the text a voice reads. */
	prompt?: string;
	/** The model's extra fields under the names in its `parameters` from `models.list()`; any other name fails with `OPTION_UNKNOWN`. */
	options?: Record<string, OptionValue>;
	/** Length of a video, one of the model's `seconds`. */
	seconds?: number;
	aspect_ratio?: AspectRatio;
	/** `false` leaves the sound out of a video whose model has `audio: "optional"`. */
	audio?: boolean;
	/** Required for a voice: one of the model's `voices[].id`. */
	voice?: string;
	image_ids?: string[];
	/** Public image links, read in place of an upload. */
	image_urls?: string[];
	audio_ids?: string[];
	audio_urls?: string[];
	video_id?: string;
	orientation?: "image" | "video";
	seed?: number;
}

export interface CreateGenerationRequest extends GenerationRequest {
	/** The quoted total. Left out, `generations.create()` quotes first and sends that total. */
	credits?: number;
	/** Public `https` address that gets a signed POST once the generation is `ready` or `failed`. */
	webhook_url?: string;
}

export interface Quote {
	/** Total price in credits: what `generations.create()` sends as `credits`. */
	credits: number;
	model: string;
	kind: GenerationKind;
	mode: GenerationMode | null;
	resolution: string | null;
	seconds: number | null;
	aspect_ratio: AspectRatio | null;
	audio: boolean | null;
	/** Fields that will not go as sent, such as `seconds` moved to the nearest the model draws. */
	warnings: string[];
}

export interface GenerationOutput {
	image_id: string | null;
	video_id: string | null;
	audio_id: string | null;
	/** Signed preview link, valid for 6 hours; an MP3 for a voice. */
	url: string;
	thumbnail_url: string | null;
}

export interface GenerationFile {
	kind: "image" | "video" | "audio" | "file";
	url: string;
	media_type: string | null;
	bytes: number;
	media_id: string | null;
	file_name: string | null;
}

export interface Generation {
	id: string;
	kind: GenerationKind;
	status: GenerationStatus;
	model: string;
	model_name: string;
	mode: GenerationMode | null;
	resolution: string | null;
	seconds: number | null;
	aspect_ratio: AspectRatio | null;
	voice: string | null;
	prompt: string | null;
	audio: boolean | null;
	voice_name: string | null;
	image_ids: string[];
	audio_ids: string[];
	video_id: string | null;
	seed: number | null;
	credits_charged: number;
	error_code: GenerationErrorCode | null;
	edit_id: string | null;
	output: GenerationOutput | null;
	outputs: GenerationFile[];
	text: string | null;
	options: Record<string, OptionValue> | null;
	expected_seconds: number | null;
	feedback: "up" | "down" | null;
	feedback_reason: string | null;
	refund_status: "requested" | "approved" | "denied" | null;
	downloaded: boolean;
	removed: boolean;
	created_at: string;
}

export interface ModelFilter {
	kind?: ModelKind;
	endpoint?: ModelEndpoint;
	/** Part of the id or the name. */
	q?: string;
	id?: string;
}

export interface ModelPricing {
	unit: ModelUnit;
	credits: number;
	mode: GenerationMode | null;
	resolution: string | null;
	silent_credits: number | null;
	usd?: number | null;
	brl?: number | null;
}

export interface ModelParameter {
	type?: string;
	enum?: (string | number | boolean)[];
	default?: string | number | boolean;
	minimum?: number;
	maximum?: number;
	maxItems?: number;
	items?: string;
}

export interface Voice {
	id: string;
	name: string;
	style: string | null;
	gender: "female" | "male" | null;
	age: "young" | "mature" | null;
	language: string | null;
	preview_url: string | null;
	portrait_url: string | null;
}

export interface Model {
	id: string;
	name: string;
	maker: string;
	kind: ModelKind;
	endpoint: ModelEndpoint;
	featured: boolean;
	pricing: ModelPricing[];
	priced_by_request: boolean;
	parameters: { properties: Record<string, ModelParameter>; required: string[] } | null;
	supported_parameters: string[];
	context_length: number | null;
	max_output_tokens: number | null;
	input_modalities: string[];
	modes: GenerationMode[];
	resolutions: string[];
	seconds: number[];
	mode_seconds: { mode: GenerationMode; seconds: number[] }[];
	aspect_ratios: AspectRatio[];
	audio: "always" | "optional" | null;
	max_images: number;
	max_audios: number;
	max_video_seconds: number | null;
	refuses: ("real_faces" | "minors" | "public_figures")[];
	voices: Voice[];
	scores: { mode: GenerationMode; points: number }[];
	typical_seconds: number | null;
	success_rate: number | null;
}

export interface PresetModel {
	id: Preset;
	model: string;
	resolution: string;
}

export interface ModelList {
	models: Model[];
	presets: { video: PresetModel[]; image: PresetModel[]; speech: PresetModel[] };
	prompt_max: number;
	max_running: number;
	improve_credits: number;
}

export interface Money {
	credits: number;
	usd: number;
	brl: number;
}

export interface PublicPrice extends Money {
	mode: string;
	resolution: string;
	/** The price without sound, for a video whose model has `audio: "optional"`. */
	silent: Money | null;
}

export interface PublicModel {
	id: string;
	name: string;
	maker: string;
	kind: "video" | "image" | "speech";
	/** What each price is per: a second of video, an image, or 1,000 characters of voice. */
	unit: "second" | "image" | "1k_characters";
	modes: string[];
	resolutions: string[];
	seconds: number[];
	aspect_ratios: string[];
	audio: string | null;
	max_images: number;
	max_video_seconds: number | null;
	prices: PublicPrice[];
}

export interface PriceList {
	updated_at: string;
	/** What one credit costs on the cheapest pack. */
	credit: { usd: number; brl: number };
	models: PublicModel[];
}

export interface Media {
	/** Library id, for `image_ids`, `audio_ids` or `video_id`. */
	id: string;
	kind: "image" | "video" | "audio";
	seconds: number | null;
}
