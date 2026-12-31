// Generated from the public contract by sdks/contract.ts: do not edit.

export type GenerationKind = "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story";

export type GenerationMode = "text" | "image" | "frames" | "references" | "edit" | "control";

export type GenerationStatus = "processing" | "ready" | "failed";

export type GenerationErrorCode =
	| "MEDIA_REJECTED"
	| "COPYRIGHT_BLOCKED"
	| "REAL_FACES_BLOCKED"
	| "SAFETY_BLOCKED"
	| "INPUT_UNSUPPORTED"
	| "SCRIPT_FAILED"
	| "MEDIA_FAILED"
	| "MEDIA_UNAVAILABLE"
	| "INSUFFICIENT_CREDITS"
	| "TIMEOUT"
	| "OUTPUT_CHECK_FAILED"
	| "TARGET_NOT_A_PERSON";

export type AspectRatio = "21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16";

export type Preset = "fast" | "balanced" | "best";

export type ModelKind = "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story" | "text" | "embedding";

export type ModelEndpoint = "generations" | "chat_completions" | "embeddings";

export type ModelUnit = "image" | "second" | "minute" | "1k_characters" | "run" | "megapixel" | "1m_input_tokens" | "1m_output_tokens" | "1m_tokens";

export type WebhookEvent =
	| "connection.connected"
	| "connection.disconnected"
	| "post.published"
	| "post.failed"
	| "generation.ready"
	| "generation.failed"
	| "submission.completed"
	| "submission.failed"
	| "render.completed"
	| "render.failed"
	| "broadcast.clip_ready";
