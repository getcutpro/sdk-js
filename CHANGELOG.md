# Changelog

## 0.6.1 (2026-12-31)

- Fixed API calls, streaming and `proxy` on Cloudflare Workers, which does not accept the `redirect: "error"` option the SDK was sending.
- Redirects are still not followed: client calls that receive one now fail with `CutProError`, and `proxy` returns the redirect status without a `Location` header.
- Every release is now tested on Node 20, 22 and 24, Bun, Deno, Cloudflare Workers and Vercel Edge.

## 0.6.0 (2026-12-31)

- **Breaking:** the `cutpro` command line is no longer part of `@cutpro/sdk`, so installing the package no longer adds the `cutpro` command and `npx @cutpro/sdk <command>` no longer works. If you use it in scripts or coding agents, switch to the [`cutpro` CLI](https://github.com/getcutpro/cli).
- On Node.js, requests now go through `node:http`, at less than half the cost of Node's `fetch`, and connections stay open between calls. A custom `fetch`, a mock or an undici proxy still sees every request.

## 0.5.0 (2026-12-31)

- Added `cutpro.api`, with one typed method for every route of the Cut.Pro API (clips, renders, social posts, analytics and more), plus `cutpro.call` for routes newer than your installed version. These routes are server only, so `proxy()` does not forward them.
- Added chat completions, with streaming, and embeddings through `cutpro.api`.
- Added a `cutpro` command line with every route as a command, plus `login`, file upload, generation with a credit spending limit and chat.
- Added the `PATH_PARAM_INVALID` and `STREAM_INTERRUPTED` error codes.

## 0.4.0 (2026-12-31)

- **Breaking:** `GenerationKind` now includes `"story"`, `"videoedit"` and the rest of the public contract through generated types, and `GenerationErrorCode` adds `INPUT_UNSUPPORTED` and `SCRIPT_FAILED`, so exhaustive `switch` statements or `Record<GenerationErrorCode, …>` maps need the new cases.
- Added the `WebhookEvent` type, listing the webhook events for connections, posts, generations, submissions, renders and broadcast clips.
- Added the `ModelUnit` type for the units used in `ModelPricing.unit`.

## 0.3.2 (2026-12-31)

- `verifyWebhook` now accepts a `CutPro-Signature` header with more than one `v1` signature and passes if any of them matches your secret, so webhooks keep verifying while you swap a rotated secret.

## 0.3.1 (2026-12-16)

- No user-facing changes: this release only reformats the README model table and the code, with the same behavior as 0.3.0.

## 0.3.0 (2026-11-24)

- Removed the `lowest` field from the `PublicPrice` type. Code that reads `price.lowest` will no longer compile. To find the cheapest option, compare the prices yourself.

## 0.2.0 (2026-11-16)

- Removed the `description` field from the `ModelParameter` type. Code that reads `description` on the parameters returned by `models.list()` will no longer type-check.
- Documented that `options` in a generation request only accepts the names listed in the model's `parameters`. Any other name fails with `OPTION_UNKNOWN`.
