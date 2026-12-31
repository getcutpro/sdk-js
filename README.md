# Cut.Pro SDK for Bun, Node, Deno, edge and the browser: Seedance, Wan, Kling, Veo and Nano Banana API

[![CI](https://github.com/getcutpro/sdk-js/actions/workflows/ci.yml/badge.svg)](https://github.com/getcutpro/sdk-js/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@cutpro/sdk)](https://www.npmjs.com/package/@cutpro/sdk) [![license](https://img.shields.io/npm/l/@cutpro/sdk)](LICENSE)

One API key for video, image and voice models: Seedance 2.5, Wan 3, Kling O3, Veo 3.1, Gemini Omni Flash, Nano Banana Pro, Seedream 5, Qwen Image, GPT Image, Grok Imagine, MiniMax and Gemini TTS voices. Priced per second of video, per image or per 1,000 characters of voice, in reais and dollars: see the [live price list](https://cut.pro/en/models). Pay with Pix or card; companies get an invoice.

The same key runs the rest of Cut.Pro: clips from long videos and lives, renders, posts to social networks, analytics and more, [one typed method per route](#the-whole-api).

Typed, zero dependencies, 7 KB minified and gzipped, one ES module on native `fetch` and Web Crypto. It comes with a [command line](#command-line) that has every route too. Built and tested with Bun; runs on Bun, Node 20.3+, Deno, Cloudflare Workers, Vercel Edge and in the browser through your own server.

```bash
bun add @cutpro/sdk
# or: npm install @cutpro/sdk, pnpm add @cutpro/sdk, deno add npm:@cutpro/sdk
```

## Quickstart

Create a key at [cut.pro/studio/me/api-keys](https://cut.pro/studio/me/api-keys). Every account starts with free credits.

```ts
import { CutPro } from "@cutpro/sdk";

const cutpro = new CutPro({ apiKey: process.env.CUTPRO_API_KEY });

const video = await cutpro.generations.generate({
	model: "bytedance/seedance-2.5",
	prompt: "a golden retriever surfing a wave at sunset, cinematic",
	seconds: 5,
	resolution: "720p",
	aspect_ratio: "16:9",
});

console.log(video.output?.url, `${video.credits_charged} credits`);
```

`generate()` quotes the request, starts it with the quoted total and waits until it is ready. Each step is also its own call.

## Seedance API in Node.js, step by step

```ts
const quote = await cutpro.generations.quote({ model: "bytedance/seedance-2.5", prompt: "a dog surfing", seconds: 5 });
console.log(`${quote.credits} credits`); // show the price and wait for a yes

const started = await cutpro.generations.create(
	{ model: "bytedance/seedance-2.5", prompt: "a dog surfing", seconds: 5, credits: quote.credits },
	{ idempotencyKey: crypto.randomUUID() },
);

const done = await cutpro.generations.wait(started.id, { timeoutMs: 10 * 60_000 });
if (done.status === "ready") console.log(done.output?.url);
```

- `create()` without `credits` quotes first and agrees to that total. With `credits`, the price is checked on the server: if it changed, nothing is charged and you get `PRICE_CHANGED` with the new total in `extra.credits`.
- `idempotencyKey`: repeating the same request with the same key within 24 hours never charges twice.
- `webhook_url` in the request gets a signed POST when the generation ends, instead of waiting.

## Wan 3 image to video

```ts
const clip = await cutpro.generations.generate({
	model: "alibaba/wan-3",
	mode: "image",
	image_urls: ["https://your-cdn.com/product.jpg"],
	prompt: "the camera slowly orbits the product, soft studio light",
	seconds: 5,
	resolution: "720p",
});
```

Local file? Upload it first: `const { id } = await cutpro.media.upload(new Blob([bytes]), { filename: "product.jpg" })` and send `image_ids: [id]`.

## Nano Banana Pro image with references

```ts
const image = await cutpro.generations.generate({
	model: "google/nano-banana-pro",
	mode: "references",
	image_urls: ["https://your-cdn.com/person.jpg", "https://your-cdn.com/jacket.jpg"],
	prompt: "the person from the first image wearing the jacket from the second, street photo",
	aspect_ratio: "4:5",
});
```

## Gemini TTS voice

```ts
const { models } = await cutpro.models.list({ id: "google/gemini-3.1-flash-tts" });
console.log(models[0]?.voices.map((voice) => voice.id));

const voice = await cutpro.generations.generate({
	model: "google/gemini-3.1-flash-tts",
	voice: "Kore",
	prompt: "Welcome to Cut.Pro. Your video is ready.",
});
console.log(voice.output?.url); // MP3
```

## Models and prices

```ts
const { models, presets } = await cutpro.models.list({ kind: "video", endpoint: "generations" });
const featured = await cutpro.models.featured({ kind: "image" });

// Public price list, no key needed: credits, dollars and reais per unit.
const prices = await new CutPro().models.prices();
```

| Kind  | Model ids                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Video | [`bytedance/seedance-2.5`](https://cut.pro/en/models/seedance-2-5), [`bytedance/seedance-2`](https://cut.pro/en/models/seedance-2), [`alibaba/wan-3`](https://cut.pro/en/models/wan-3), [`kling/kling-o3-pro`](https://cut.pro/en/models/kling-o3-pro), [`kling/kling-3-pro`](https://cut.pro/en/models/kling-3-pro), [`google/veo-3.1`](https://cut.pro/en/models/veo-3-1), [`google/gemini-omni-flash-1.1`](https://cut.pro/en/models/gemini-omni-flash-1-1), [`xai/grok-imagine-video-1.5`](https://cut.pro/en/models/grok-imagine-video-1-5), [`minimax/h3`](https://cut.pro/en/models/h3) |
| Image | [`google/nano-banana-pro`](https://cut.pro/en/models/nano-banana-pro), [`bytedance/seedream-5-pro`](https://cut.pro/en/models/seedream-5-pro), [`alibaba/qwen-image-3-pro`](https://cut.pro/en/models/qwen-image-3-pro), [`openai/gpt-image-2.5`](https://cut.pro/en/models/gpt-image-2-5), [`xai/grok-imagine-image-2`](https://cut.pro/en/models/grok-imagine-image-2)                                                                                                                                                                                                                       |
| Voice | [`google/gemini-3.1-flash-tts`](https://cut.pro/en/models/gemini-3-1-flash-tts), [`minimax/speech-2.8-hd`](https://cut.pro/en/models/speech-2-8-hd)                                                                                                                                                                                                                                                                                                                                                                                                                                            |

The full catalog (every image, video and voice model, plus music, sound, avatars and 3D) is in `models.list()` and at [cut.pro/en/models](https://cut.pro/en/models). Prices change: read them from the API, never hard-code them.

## The whole API

`cutpro.api` has one method per route, named after its operation in the [API reference](https://cut.pro/docs/reference). Path, query and body go in one object, with the names the reference uses, and the answer is typed.

```ts
const video = await cutpro.api.analyzeVideo({ url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" });
console.log(`${video.credits_cost} credits`); // show the price and wait for a yes

const submission = await cutpro.api.createSubmission({ videoId: video.id });

// Once the `submission.completed` webhook arrives, or getSubmission() says `completed`:
const { clips } = await cutpro.api.listClips({ videoId: video.id, submissionId: submission.id, sort: "rating", limit: 5 });

const dropped = await cutpro.api.listConnections({ status: "disconnected" });
await cutpro.api.deleteRenders({ render_ids: ["132845352971669504"] });
```

- Types are exported as `ListClipsParams` and `ListClipsResult`, one pair per method.
- A `POST` here is never retried, so it never posts or charges twice.
- Server only: `proxy()` does not forward these routes.
- A route newer than your version still works: `cutpro.call("GET", "/videos/{videoId}", { videoId })`.

## Chat and embeddings

```ts
const messages = [{ role: "user", content: "Write three titles for a video about coffee." }];
const answer = await cutpro.api.createChatCompletion({ model: "deepseek/deepseek-v4.1-flash", messages });
console.log(answer.choices[0]?.message.content);

// Or piece by piece, as the model writes:
for await (const event of cutpro.api.streamChatCompletion({ model: "deepseek/deepseek-v4.1-flash", messages })) {
	process.stdout.write(event.choices[0]?.delta.content ?? "");
}

const { data } = await cutpro.api.createEmbeddings({ model: "baai/bge-m3", input: ["He finally beat the final boss"] });
```

Any other field of the OpenAI format goes along as written. The OpenAI SDK works with the same key too, with `baseURL: "https://api.cut.pro/api/v1"`.

## Command line

Every route is a command, and answers are JSON on the standard output, ready for `jq` or a coding agent.

```bash
npm install -g @cutpro/sdk   # or run it once with: npx @cutpro/sdk <command>
cutpro login                 # or set CUTPRO_API_KEY

cutpro upload podcast.mp4
cutpro create-submission <video-id> --translate-to en
cutpro list-clips <video-id> <submission-id> --sort rating --limit 5
cutpro delete-renders --render-ids 1 --render-ids 2

cutpro generate "a dog surfing at sunset" --model bytedance/seedance-2.5 --seconds 5 --credits 300 --output dog.mp4
cutpro chat "Write three titles for a video about coffee" --model deepseek/deepseek-v4.1-flash
```

- `cutpro help` lists the commands and `cutpro <command> --help` says what each one takes.
- A JSON field goes as text: `--timeframe '{"start":0,"end":1800}'`. The whole request can come in `--data '{...}'`, `--data @request.json` or `--data -`.
- `generate --credits` is the most you accept to spend: above it, nothing is generated.
- An error prints `{"code": "...", "status": 404}` on the standard error. The exit code is `1` for an error of the API and `2` for a wrong command.
- `login` keeps the key in `~/.config/cutpro/key`, readable only by you.

## Errors

Every error is a `CutProError` with a stable `code`, the HTTP `status` and `extra` when there is something to act on.

```ts
import { CutProError } from "@cutpro/sdk";

try {
	await cutpro.generations.generate({ model: "bytedance/seedance-2.5", prompt: "a dog surfing", seconds: 3 });
} catch (error) {
	if (!(error instanceof CutProError)) throw error;
	switch (error.code) {
		case "INSUFFICIENT_CREDITS":
			console.log("Top up at", error.extra?.top_up_url);
			break;
		case "SECONDS_INVALID":
			console.log("Allowed seconds:", error.extra?.allowed);
			break;
		case "SAFETY_BLOCKED":
			console.log("The model refused the prompt; credits are already back.");
			break;
		default:
			throw error;
	}
}
```

`status` is `0` for errors raised by the client: `WAIT_TIMEOUT`, `API_KEY_IN_BROWSER`, `PROXY_REQUIRED_IN_BROWSER`, `INSECURE_BASE_URL`, `PATH_PARAM_INVALID`, `STREAM_INTERRUPTED` (a streamed answer ended before its end), or a generation that ended `failed` (its `error_code` becomes `code`, and the credits come back on their own). Full list in the [error catalog](https://cut.pro/docs/en/errors).

## In the browser

The key spends credits, so it never goes to a page: the client refuses it there (`API_KEY_IN_BROWSER`). The page talks to your server, and `proxy()` forwards only what a generation needs (models, prices, quote, create, get) with the key added on the server.

```ts
// Server: Bun.serve, a Next.js route handler, Hono, Cloudflare Workers or Deno.
import { proxy } from "@cutpro/sdk";

Bun.serve({
	routes: {
		"/api/cutpro/*": (request) => proxy(request, { prefix: "/api/cutpro", authorize: (request) => isSignedIn(request) }),
	},
});
```

```ts
// Page: same methods, no key.
import { CutPro } from "@cutpro/sdk";

const cutpro = new CutPro({ baseURL: "/api/cutpro" });
const quote = await cutpro.generations.quote({ model: "bytedance/seedance-2-fast", prompt: "a dog surfing", seconds: 5 });
```

`authorize` is where you check your own session: whoever reaches the route spends your credits. Bodies over 1 MB are refused; upload files from the server with `media.upload`.

## Webhooks

```ts
import { verifyWebhook } from "@cutpro/sdk";

const secret = (await cutpro.generations.webhookSecret()).secret; // store it with your other secrets

// In your webhook route, with the raw body before any JSON.parse:
if (!(await verifyWebhook(await request.text(), request.headers.get("CutPro-Signature"), secret))) return new Response(null, { status: 401 });
```

It checks the HMAC of the exact body, refuses signatures older than five minutes and compares in constant time.

## Options

```ts
new CutPro({
	apiKey: "...", // server only; defaults to process.env.CUTPRO_API_KEY
	workspaceId: "...", // only for a key that reaches more than one workspace
	baseURL: "/api/cutpro", // your proxy in a browser; https://api.cut.pro/api/v1 by default
	timeoutMs: 90_000, // per request, retries included
	fetch: customFetch,
	headers: { "X-Trace": "1" },
});
```

Every method takes `{ signal }` to cancel.

## Security and reliability

- The key only travels in the `X-Api-Key` header, never in a URL, and a redirect is refused so it never follows one to another host.
- `baseURL` must be `https`, except on localhost.
- `generations.create` sends an `Idempotency-Key` (a fresh UUID unless you pass one), so a retry or a repeated call never charges twice.
- Dropped connections, `429` and `5xx` are retried twice with backoff, honoring `Retry-After`; uploads and the `POST` methods of `cutpro.api` are never retried.
- Each request has a timeout, and waiting uses the server's long poll instead of hammering it.
- Nothing outlives a request: its timer and its listener on your `signal` go with it, and a stream you leave early closes its connection.

## Links

- [Generation guide](https://cut.pro/docs/en/generations) and [API reference](https://cut.pro/docs/reference)
- [Python SDK](https://github.com/getcutpro/sdk-python), [Vercel AI SDK provider](https://github.com/getcutpro/ai-sdk-provider), [n8n node](https://github.com/getcutpro/n8n-nodes-cutpro), [examples](https://github.com/getcutpro/examples)

## Em português

SDK oficial da Cut.Pro para Bun, Node, Deno, edge e navegador: uma chave de API para Seedance 2.5, Wan 3, Kling O3, Veo 3.1, Nano Banana Pro, Seedream 5, GPT Image, Grok Imagine, MiniMax e vozes do Gemini TTS. Preço por segundo de vídeo, por imagem ou por 1.000 caracteres de voz, em reais: veja a [tabela de preços ao vivo](https://cut.pro/pt-BR/models). Pague com Pix ou cartão, com nota fiscal para empresas. Toda conta começa com créditos grátis.

```ts
import { CutPro } from "@cutpro/sdk";

const cutpro = new CutPro({ apiKey: process.env.CUTPRO_API_KEY });
const video = await cutpro.generations.generate({ model: "bytedance/seedance-2.5", prompt: "um cachorro surfando no pôr do sol", seconds: 5 });
console.log(video.output?.url);
```

Crie a chave em [cut.pro/studio/me/api-keys](https://cut.pro/studio/me/api-keys). Guia em português: [cut.pro/docs/generations](https://cut.pro/docs/generations). Página de cada modelo, com preço e exemplos: [Seedance 2.5](https://cut.pro/pt-BR/models/seedance-2-5), [Wan 3](https://cut.pro/pt-BR/models/wan-3), [Nano Banana Pro](https://cut.pro/pt-BR/models/nano-banana-pro), [Gemini 3.1 Flash TTS](https://cut.pro/pt-BR/models/gemini-3-1-flash-tts).

## License

MIT
