# Changelog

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
