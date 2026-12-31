// Generated from the public contract by sdks/contract.ts: do not edit.
import type { ApiCall, ApiStream, RequestOptions } from "./index.js";

export type GetWorkspaceResult = {
	/** Workspace ID. */
	id: string;
	/** Workspace name. */
	name: string;
	/** Whether this is the user's personal workspace rather than a team one. */
	is_personal: boolean;
	/** Workspace status, `active` today. */
	status: string;
	role: "admin" | "member";
	/** ID of the current plan. */
	plan_id: string;
	/** Name of the current plan. */
	plan_name: string | null;
	/** Whether the workspace is on the free plan. */
	plan_is_free: boolean;
	/** Current credit balance. */
	credits: number;
	/** Whether usage is free right now, so jobs do not consume the balance. */
	credits_unlimited: boolean;
	/** When free usage ends, or `null` for no end date. */
	credits_unlimited_until: string | null;
	/** Extra purchased seats. Always `0` today, since seats come with the plan. */
	seat_count: number;
	/** Most members the workspace can have on its plan. */
	max_total_seats: number;
	/** Members in the workspace, owner included. */
	member_count: number;
	/** When the workspace was created. */
	created_at: string;
};

export interface ListWorkspacesParams {
	/** Text to find in the name. */
	search?: string;
}
export type ListWorkspacesResult = {
	workspaces: {
		/** Workspace ID, sent as `X-Workspace-Id` to act inside it. */
		id: string;
		name: string;
		/** Whether this is the key owner's personal workspace. */
		is_personal: boolean;
		created_at: string;
	}[];
};

export interface CreateWorkspaceParams {
	/** Workspace name, usually your client's name. */
	name: string;
}
export type CreateWorkspaceResult = {
	/** Workspace ID, sent as `X-Workspace-Id` to act inside it. */
	id: string;
	name: string;
	/** Whether this is the key owner's personal workspace. */
	is_personal: boolean;
	created_at: string;
};

export interface RenameWorkspaceParams {
	id: string;
	/** Workspace name, usually your client's name. */
	name: string;
}
export type RenameWorkspaceResult = {
	success: boolean;
};

export interface DeleteWorkspaceParams {
	id: string;
}
export type DeleteWorkspaceResult = {
	success: boolean;
};

export interface DeleteWorkspacesParams {
	/** Workspaces to delete, up to 20. Repeated IDs count once. */
	workspace_ids: string[];
}
export type DeleteWorkspacesResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code:
			| "CANNOT_DELETE_PERSONAL_WORKSPACE"
			| "NOT_ADMIN"
			| "IMPERSONATED"
			| "WORKSPACE_NOT_FOUND"
			| "WORKSPACE_HAS_SUBSCRIPTION"
			| "WORKSPACE_HAS_CHAMPIONSHIP"
			| "UNKNOWN_ERROR";
	}[];
};

export type GetBalanceResult = {
	balance: number;
	/** Whether usage is free right now, so the balance does not go down. */
	unlimited: boolean;
	/** When free usage ends, or `null` for no end date. */
	unlimited_until: string | null;
};

export interface GetBalanceHistoryParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 50. */
	limit?: number;
	type?: "credit" | "debit" | "refund" | "bonus" | "subscription_renewal" | "subscription_activation";
	reference_type?:
		| "subscription"
		| "refund"
		| "bonus"
		| "usage"
		| "adjustment"
		| "championship"
		| "championship_prize"
		| "championship_refund"
		| "championship_period_prize"
		| "championship_per_thousand_views"
		| "championship_per_post"
		| "credit_bundle"
		| "workspace_transfer"
		| "referral";
	/** Only what this ID caused, such as a submission. */
	reference_id?: string;
	/** Only what was created at or after this time. */
	created_after?: string;
	/** Only what was created before this time. */
	created_before?: string;
}
export type GetBalanceHistoryResult = {
	transactions: {
		id: string;
		type: "credit" | "debit" | "refund" | "bonus" | "subscription_renewal" | "subscription_activation";
		/** Change in balance, negative for charges. */
		amount: number;
		/** Balance right after this transaction. */
		balance_after: number;
		reference_type:
			| "subscription"
			| "refund"
			| "bonus"
			| "usage"
			| "adjustment"
			| "championship"
			| "championship_prize"
			| "championship_refund"
			| "championship_period_prize"
			| "championship_per_thousand_views"
			| "championship_per_post"
			| "credit_bundle"
			| "workspace_transfer"
			| "referral"
			| null;
		/** ID of what caused it, such as a submission or subscription. */
		reference_id: string | null;
		description: string | null;
		/** Whether the usage was free. `amount` is then what it would have cost, and the balance did not change. */
		waived: boolean;
		/** When these credits expire, for credits that do. */
		expires_at: string | null;
		created_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface ListCreditOffersParams {
	language?: "pt" | "en" | "es";
}
export type ListCreditOffersResult = {
	/** Whether the key's user can pay for this workspace. Otherwise only its owner can. */
	can_buy: boolean;
	current_plan: {
		id: string;
		name: string | null;
		is_free: boolean;
	};
	/** Plans, whose credits renew every month. */
	plans: {
		id: string;
		name: string;
		currency: string;
		credits_per_month: number;
		/** Price in cents of `currency`. */
		monthly_price_cents: number;
		/** Yearly price, charged once, in cents of `currency`. */
		annual_price_cents: number;
		/** What the plan includes. */
		highlights: string[];
		/** Whether this is the workspace's current plan. */
		current: boolean;
		monthly_checkout_url: string;
		annual_checkout_url: string;
	}[];
	/** One-time credit packs, smallest first. */
	packs: {
		id: string;
		credits: number;
		currency: string;
		/** Price in cents of `currency`. */
		price_cents: number;
		checkout_url: string;
	}[];
};

export interface TransferCreditsParams {
	/** Workspace that receives the credits. */
	to_workspace_id: string;
	/** Credits to move. */
	credits: number;
}
export type TransferCreditsResult = {
	/** Transfer ID. */
	id: string;
	/** This workspace's balance after the transfer. */
	balance: number;
	/** The receiving workspace's balance after the transfer. */
	to_balance: number;
};

export type GetAutoTopupResult = {
	min_threshold: number;
	max_threshold: number;
	auto_topup: {
		enabled: boolean;
		threshold_credits: number;
		/** Credits bought on each top-up. */
		credits: number;
		currency: string;
		/** What each top-up charges now, in cents of `currency`. */
		price_cents: number | null;
		card: {
			brand: string;
			last4: string;
		} | null;
		disabled_reason: "card_failed" | "price_unavailable" | "admin" | null;
		/** The card's last decline code. */
		last_failure_code: string | null;
		last_attempt_at: string | null;
	} | null;
};

export interface SaveAutoTopupParams {
	enabled: boolean;
	/** Top up when the balance drops below this. */
	threshold_credits: number;
	/** Credits bought on each top-up. */
	credits: number;
}
export type SaveAutoTopupResult =
	| {
			status: "saved";
			card: {
				brand: string;
				last4: string;
			} | null;
	  }
	| {
			status: "card_required";
			/** Page where the owner saves the card. */
			card_url: string;
	  };

export interface PurchaseCreditsParams {
	/** Credits to buy. */
	credits: number;
}
export type PurchaseCreditsResult =
	| {
			id: string;
			status: "completed";
			credits: number;
			price_cents: number;
			currency: string;
	  }
	| {
			id: string;
			status: "processing";
			credits: number;
			price_cents: number;
			currency: string;
	  };

export interface GetPurchaseParams {
	id: string;
}
export type GetPurchaseResult = {
	id: string;
	status: "processing" | "completed" | "failed" | "refunded" | "partially_refunded" | "disputed";
	credits: number;
	price_cents: number;
	refunded_cents: number;
	currency: string;
	created_at: string;
};

export interface CreateVideoUploadParams {
	/** Original file name, used for the extension and as a fallback title. */
	file_name: string;
	/** File size in bytes. */
	file_size: number;
	/** MIME type of the file, `video/mp4` by default. The PUT must send the same `Content-Type`. */
	content_type?: string;
	/** What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload. */
	destination?: "clipper" | "editor";
}
export type CreateVideoUploadResult =
	| {
			mode: "single";
			/** Video ID to pass to `POST /videos/upload/complete` after the PUT. */
			video_id: string;
			/** URL to PUT the raw bytes to. */
			upload_url: string;
			/** Seconds until `upload_url` expires. */
			expires_in: number;
	  }
	| {
			mode: "multipart";
			/** Video ID to pass to both complete calls. */
			video_id: string;
			/** Multipart upload ID, sent back when completing or aborting. */
			upload_id: string;
			/** One PUT URL per part, in order. Index 0 is part number 1. */
			part_urls: string[];
			/** Bytes per part. Every part but the last is exactly this size. */
			part_size: number;
			/** Seconds until the part URLs expire. */
			expires_in: number;
	  };

export interface CompleteVideoMultipartUploadParams {
	/** The `video_id` from `POST /videos/upload`. */
	video_id: string;
	/** The `upload_id` from `POST /videos/upload`. */
	upload_id: string;
	/** What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload. */
	destination?: "clipper" | "editor";
	/** Every uploaded part, ordered by `part_number`. */
	parts: {
		/** Part number, starting at 1, matching the position in `part_urls`. */
		part_number: number;
		/** `ETag` header returned by that part's PUT. */
		etag: string;
	}[];
}
export type CompleteVideoMultipartUploadResult = {
	video_id: string;
};

export interface AbortVideoMultipartUploadParams {
	/** The `video_id` from `POST /videos/upload`. */
	video_id: string;
	/** The `upload_id` from `POST /videos/upload`. */
	upload_id: string;
	/** What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload. */
	destination?: "clipper" | "editor";
}
export type AbortVideoMultipartUploadResult = {
	video_id: string;
};

export interface CompleteVideoUploadParams {
	/** The `video_id` returned by `POST /videos/upload`. */
	video_id: string;
	/** Original file name, used as the video title. */
	file_name: string;
	/** Duration in seconds. */
	duration: number;
	/** Width in pixels. */
	width: number;
	/** Height in pixels. */
	height: number;
	/** What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload. */
	destination?: "clipper" | "editor";
}
export type CompleteVideoUploadResult =
	| {
			/** Edit of the uploaded video, to pass to `POST /posts`. Only with `destination: editor`. */
			edit_id: string;
	  }
	| {
			/** Video ID, to clip with `POST /videos/{videoId}/submissions`. */
			id: string;
			title: string;
			description: string;
			author: string;
			platform: string;
			duration: number;
			thumbnail_url: string;
			/** Credits to clip this video, charged on submit unless `credits_unlimited` is `true`. */
			credits_cost: number;
			/** Credit cost before any plan discount. */
			credits_original: number;
			/** Plan discount, in percent. */
			discount_percent: number;
			/** Whether the clips will carry a CutPro watermark. */
			force_watermark: boolean;
			/** Current credit balance. */
			current_balance: number;
			/** Whether usage is free right now, so the job will not consume credits. */
			credits_unlimited: boolean;
	  };

export interface ListVideosParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 12. */
	limit?: number;
	sort?: "recent" | "oldest" | "title" | "title-desc";
	/** Text to find in the title, description or author. */
	search?: string;
	/** `active` has a submission whose clips are still available, `expired` has none. */
	status?: "active" | "expired";
	/** Only videos of this platform, such as `youtube`, or `upload` for uploaded files. */
	platform?: string;
}
export type ListVideosResult = {
	videos: {
		/** Video ID. */
		id: string;
		/** Title on the source platform. */
		title: string;
		/** Channel or creator name. */
		author: string;
		/** Source platform, such as `youtube` or `upload`. */
		platform: string;
		/** Duration in seconds. */
		duration: number;
		/** Thumbnail URL. */
		thumbnail_url: string;
		/** Link to the source video, or `null` when it is gone. */
		video_url: string | null;
		/** Clips across all submissions. */
		clips_count: number;
		/** Clips edited. */
		edited_count: number;
		/** Clips rendered. */
		exported_count: number;
		/** Clips posted. */
		posted_count: number;
		/** Submissions of this video. */
		submissions_count: number;
		last_submission?: {
			status: "queued" | "downloading" | "transcribing" | "video_analysis" | "analyzing" | "finalizing" | "completed" | "failed";
			error_code:
				| "DOWNLOAD_FAILED"
				| "DOWNLOAD_ACCESS_DENIED"
				| "DOWNLOAD_MEMBERS_ONLY"
				| "DOWNLOAD_PRIVATE_VIDEO"
				| "DOWNLOAD_GEO_RESTRICTED"
				| "DOWNLOAD_TIMEOUT"
				| "DOWNLOAD_NETWORK"
				| "DOWNLOAD_NO_AUDIO"
				| "DOWNLOAD_NOT_AVAILABLE"
				| "DOWNLOAD_REMOVED_BY_UPLOADER"
				| "DOWNLOAD_PREMIERE_NOT_STARTED"
				| "DOWNLOAD_LIVE_IN_PROGRESS"
				| "TRANSCRIBE_FAILED"
				| "VIDEO_ANALYSIS_FAILED"
				| "ANALYZE_FAILED"
				| "GENERATE_FAILED"
				| "EMPTY_TRANSCRIPT"
				| "UPLOAD_CORRUPTED"
				| "UNKNOWN"
				| null;
			waiting_reason: "SOURCE_PREMIERE_SCHEDULED" | "SOURCE_LIVE_IN_PROGRESS" | "SOURCE_VOD_PROCESSING" | null;
			/** Start time announced for the premiere, when known. */
			waiting_until: string | null;
			/** Estimated seconds until it finishes. */
			estimated_time: number | null;
			/** Position in the queue, while queued. */
			queue_position: number | null;
			/** Whether it gets priority processing. */
			is_priority: boolean;
			/** When the submission was created. */
			created_at: string;
			/** When it finished, or `null` while running. */
			completed_at: string | null;
		};
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface AnalyzeVideoParams {
	/** Public video URL, such as a YouTube, Twitch, Kick or TikTok link. */
	url: string;
}
export type AnalyzeVideoResult = {
	/** Video ID, to clip with `POST /videos/{videoId}/submissions`. */
	id: string;
	/** Video title. */
	title: string;
	/** Video description. */
	description: string;
	/** Channel or creator name. */
	author: string;
	/** Source platform, such as `youtube`. */
	platform: string;
	/** Duration in seconds. */
	duration: number;
	/** Thumbnail URL. */
	thumbnail_url: string;
	/** Credits to clip this video, charged on submit unless `credits_unlimited` is `true`. */
	credits_cost: number;
	/** Price before discounts. */
	credits_original: number;
	/** Discount applied, in percent. */
	discount_percent: number;
	/** Whether the clips will carry a CutPro watermark, which a paid plan removes. */
	force_watermark: boolean;
	/** Current credit balance. */
	current_balance: number;
	/** Whether usage is free right now, so the job will not consume credits. */
	credits_unlimited: boolean;
};

export interface DeleteVideosParams {
	/** Videos to delete, up to 100. Repeated IDs count once. */
	video_ids: string[];
}
export type DeleteVideosResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "CLIP_FORBIDDEN" | "EDIT_HAS_SCHEDULED_POSTS" | "MEDIA_NOT_FOUND" | "MEDIA_FORBIDDEN" | "MEDIA_IN_USE";
	}[];
};

export interface DeleteVideoParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
}
export type DeleteVideoResult =
	| {
			/** Storage freed, in bytes. Only for an editor upload. */
			freed_bytes: number;
	  }
	| undefined;

export interface GetVideoParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
}
export type GetVideoResult = {
	/** Video ID. */
	id: string;
	/** Title on the source platform, or the file name of an upload. */
	title: string;
	/** Channel or creator name. */
	author: string;
	/** Source platform, such as `youtube` or `upload`. */
	platform: string;
	/** Duration in seconds. */
	duration: number;
	/** Thumbnail URL, empty when there is none. Expires, so do not store it. */
	thumbnail_url: string;
	/** Link to the source video, or `null` when it is gone. */
	video_url: string | null;
	/** An open championship you have not joined where clips of this video count. */
	open_championship: {
		id: string;
		name: string;
		/** Prize money still to be won, in BRL. */
		remaining_prize_brl: number;
		ends_at: string;
	} | null;
};

export interface DownloadVideoSubtitlesParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	format?: "srt" | "txt";
}
export type DownloadVideoSubtitlesResult = string;

export interface RequestVideoQualityParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
}
export type RequestVideoQualityResult = void;

export interface GetVideoQualityParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
}
export type GetVideoQualityResult = {
	/** Whether it is being fetched. */
	upgrading: boolean;
	/** Whether renders can use it. */
	ready: boolean;
	/** Whether the fetch failed. Ask again with `POST`. */
	failed: boolean;
};

export interface CreateSubmissionParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	source_language?: "auto" | "en" | "pt";
	/** Strategy to clip with, from `GET /strategies`. Defaults to the standard settings. */
	strategy_id?: string | null;
	/** Part of the video to clip. Defaults to all of it. */
	timeframe?: {
		/** Start, in seconds, inclusive. */
		start: number;
		/** End, in seconds, exclusive. */
		end: number;
	} | null;
	/** Template from `GET /templates` to apply to every clip. An unknown one answers `404 TEMPLATE_NOT_FOUND` before any charge. */
	template_id?: string | null;
	/** Language code (ISO 639-1) to translate the captions into, at an extra cost refunded if the video is already in that language. Defaults to the strategy's setting, and `""` turns translation off. */
	translate_to?: string;
}
export type CreateSubmissionResult = {
	/** Submission ID, to poll for progress. */
	id: string;
	/** ID of the source video. */
	video_id: string;
	status: "queued";
	/** Credits taken from the balance, `0` during free usage. */
	credits_charged: number;
};

export interface ListSubmissionsParams {
	videoId: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only submissions in this state. */
	status?: "queued" | "downloading" | "transcribing" | "video_analysis" | "analyzing" | "finalizing" | "completed" | "failed";
	/** Only submissions that used this strategy. */
	strategy_id?: string;
	/** Only what was created at or after this time. */
	created_after?: string;
	/** Only what was created before this time. */
	created_before?: string;
}
export type ListSubmissionsResult = {
	submissions: {
		/** Submission ID. */
		id: string;
		status: "queued" | "downloading" | "transcribing" | "video_analysis" | "analyzing" | "finalizing" | "completed" | "failed";
		error_code:
			| "DOWNLOAD_FAILED"
			| "DOWNLOAD_ACCESS_DENIED"
			| "DOWNLOAD_MEMBERS_ONLY"
			| "DOWNLOAD_PRIVATE_VIDEO"
			| "DOWNLOAD_GEO_RESTRICTED"
			| "DOWNLOAD_TIMEOUT"
			| "DOWNLOAD_NETWORK"
			| "DOWNLOAD_NO_AUDIO"
			| "DOWNLOAD_NOT_AVAILABLE"
			| "DOWNLOAD_REMOVED_BY_UPLOADER"
			| "DOWNLOAD_PREMIERE_NOT_STARTED"
			| "DOWNLOAD_LIVE_IN_PROGRESS"
			| "TRANSCRIBE_FAILED"
			| "VIDEO_ANALYSIS_FAILED"
			| "ANALYZE_FAILED"
			| "GENERATE_FAILED"
			| "EMPTY_TRANSCRIPT"
			| "UPLOAD_CORRUPTED"
			| "UNKNOWN"
			| null;
		/** Estimated seconds until it finishes, while queued. */
		estimated_time: number | null;
		/** Position in the queue, while queued. */
		queue_position: number | null;
		/** Whether it gets priority processing. */
		is_priority: boolean;
		/** Strategy used, or `null` for the default settings. */
		strategy_id: string | null;
		/** Part of the video that was clipped. */
		timeframe: {
			/** Start, in seconds. */
			start: number;
			/** End, in seconds. */
			end: number;
		};
		/** Price of the submission in credits, even when free usage meant nothing was charged. */
		credit_cost: number | null;
		/** Whether the video was clipped before, which may lower the price. */
		is_reclip: boolean;
		/** Number of clips, once `completed`. */
		clips_count: number;
		/** Whether the clips were deleted after the retention period. Submit the video again to get new ones. */
		expired: boolean;
		/** When the submission was created. */
		created_at: string;
		/** When it finished, or `null` while running. */
		completed_at: string | null;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetSubmissionParams {
	videoId: string;
	submissionId: string;
}
export type GetSubmissionResult = {
	/** Submission ID. */
	id: string;
	/** ID of the source video. */
	video_id: string;
	status: "queued" | "downloading" | "transcribing" | "video_analysis" | "analyzing" | "finalizing" | "completed" | "failed";
	error_code:
		| "DOWNLOAD_FAILED"
		| "DOWNLOAD_ACCESS_DENIED"
		| "DOWNLOAD_MEMBERS_ONLY"
		| "DOWNLOAD_PRIVATE_VIDEO"
		| "DOWNLOAD_GEO_RESTRICTED"
		| "DOWNLOAD_TIMEOUT"
		| "DOWNLOAD_NETWORK"
		| "DOWNLOAD_NO_AUDIO"
		| "DOWNLOAD_NOT_AVAILABLE"
		| "DOWNLOAD_REMOVED_BY_UPLOADER"
		| "DOWNLOAD_PREMIERE_NOT_STARTED"
		| "DOWNLOAD_LIVE_IN_PROGRESS"
		| "TRANSCRIBE_FAILED"
		| "VIDEO_ANALYSIS_FAILED"
		| "ANALYZE_FAILED"
		| "GENERATE_FAILED"
		| "EMPTY_TRANSCRIPT"
		| "UPLOAD_CORRUPTED"
		| "UNKNOWN"
		| null;
	/** Number of clips, once `completed`. */
	clips_count: number;
	/** Position in the queue, while queued. */
	queue_position: number | null;
	/** Estimated seconds until it finishes, while queued. */
	estimated_time: number | null;
	waiting_reason: "SOURCE_PREMIERE_SCHEDULED" | "SOURCE_LIVE_IN_PROGRESS" | "SOURCE_VOD_PROCESSING" | null;
	/** Start time the platform announced for the premiere, when known. */
	waiting_until: string | null;
	/** When the submission was created. */
	created_at: string;
	/** When it finished, or `null` while running. */
	completed_at: string | null;
};

export interface DeleteSubmissionParams {
	videoId: string;
	submissionId: string;
}
export type DeleteSubmissionResult = void;

export interface DeleteSubmissionsParams {
	videoId: string;
	/** Submissions to delete, up to 100. Repeated IDs count once. */
	submission_ids: string[];
}
export type DeleteSubmissionsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "SUBMISSION_NOT_FOUND" | "SUBMISSION_FORBIDDEN" | "SUBMISSION_ALREADY_FINISHED" | "EDIT_HAS_SCHEDULED_POSTS";
	}[];
};

export interface RetrySubmissionParams {
	videoId: string;
	submissionId: string;
}
export type RetrySubmissionResult = {
	/** Submission ID, to poll for progress. */
	id: string;
	/** ID of the source video. */
	video_id: string;
	status: "queued";
	/** Credits taken from the balance, `0` during free usage. */
	credits_charged: number;
};

export interface ApplyTemplateParams {
	videoId: string;
	submissionId: string;
	/** Template to apply, from `GET /templates`. */
	template_id: string;
	/** Clips to apply it to. Defaults to every clip of the submission. */
	clip_ids?: string[];
}
export type ApplyTemplateResult =
	| {
			/** Always `0`: no clip matched. */
			clips_count: number;
	  }
	| {
			/** Number of clips the template is being applied to. */
			clips_count: number;
	  };

export interface GetTemplateJobParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
}
export type GetTemplateJobResult = {
	status: "queued" | "processing" | "completed" | "failed";
	/** Clips in the batch. */
	clips_count: number;
	/** Clips that already have the template, with their `edit_id` in the clip list. */
	applied_count: number;
	failed_count: number;
	/** Clips the template failed on. Send them again in `clip_ids` to retry. */
	failed_ids: string[];
	/** When the batch started. */
	started_at: string;
};

export interface ListClipsParams {
	videoId: string;
	submissionId: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	sort?: "rating" | "duration" | "title" | "start_time";
	order?: "asc" | "desc";
	/** Lowest `rating` to include. */
	min_rating?: number;
	/** Highest `rating` to include. */
	max_rating?: number;
	/** Only clips already `posted`, `scheduled` to post, or in no post (`unposted`). */
	post?: "unposted" | "scheduled" | "posted";
	/** Text to find in the title. */
	search?: string;
}
export type ListClipsResult = {
	clips: {
		/** Clip ID. */
		id: string;
		/** Title written for the clip. */
		title: string;
		/** Why this moment is worth clipping. */
		description: string;
		/** Score from 0 to 10 of how engaging the moment is. */
		rating: number;
		/** Start within the source video, in seconds. */
		start_time: number;
		/** End within the source video, in seconds. */
		end_time: number;
		/** Spoken language, such as `en`. */
		language: string;
		/** When the clip was made. */
		created_at: string;
		/** Thumbnail URL. Expires, so do not store it. */
		thumbnail_url: string;
		/** URL to download the clip before editing. Expires, so do not store it. */
		download_url: string;
		/** URL to stream the clip before editing. Expires, so do not store it. */
		play_url: string;
		/** Whether a template was applied, so the clip is ready to render. */
		has_template_applied: boolean;
		/** Edit of the clip, once templated or rendered. Pass it to `POST /renders` or `POST /posts`. */
		edit_id: string | null;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetClipParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
}
export type GetClipResult = {
	/** Clip ID. */
	id: string;
	/** Title written for the clip. */
	title: string;
	/** Why this moment is worth clipping. */
	description: string;
	/** Score from 0 to 10 of how engaging the moment is. */
	rating: number;
	/** Start within the source video, in seconds. */
	start_time: number;
	/** End within the source video, in seconds. */
	end_time: number;
	/** Spoken language, such as `en`. */
	language: string;
	/** When the clip was made. */
	created_at: string;
	/** Thumbnail URL. Expires, so do not store it. */
	thumbnail_url: string;
	/** URL to download the clip before editing. Expires, so do not store it. */
	download_url: string;
	/** URL to stream the clip before editing. Expires, so do not store it. */
	play_url: string;
	/** Whether a template was applied, so the clip is ready to render. */
	has_template_applied: boolean;
	/** Edit of the clip, once templated or rendered. Pass it to `POST /renders` or `POST /posts`. */
	edit_id: string | null;
};

export interface DeleteClipParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
}
export type DeleteClipResult = void;

export interface DeleteClipsParams {
	videoId: string;
	submissionId: string;
	/** Clips to delete, up to 1000. Repeated IDs count once. */
	clip_ids: string[];
}
export type DeleteClipsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "CLIP_RESULT_NOT_FOUND" | "CLIP_RESULT_FORBIDDEN" | "EDIT_HAS_SCHEDULED_POSTS";
	}[];
};

export interface DownloadClipSubtitlesParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
	format?: "srt" | "txt";
}
export type DownloadClipSubtitlesResult = string;

export interface ListClipIdsParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	sort?: "rating" | "duration" | "title" | "start_time";
	order?: "asc" | "desc";
	/** Lowest `rating` to include. */
	min_rating?: number;
	/** Highest `rating` to include. */
	max_rating?: number;
	/** Only clips already `posted`, `scheduled` to post, or in no post (`unposted`). */
	post?: "unposted" | "scheduled" | "posted";
	/** Text to find in the title. */
	search?: string;
}
export type ListClipIdsResult = {
	ids: string[];
};

export interface DuplicateClipParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
}
export type DuplicateClipResult = {
	/** ID of the new clip, in the same submission. */
	clip_id: string;
};

export interface RateClipParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
	feedback: "up" | "down" | null;
	reason?: "bad_cut" | "bad_duration" | "wrong_framing" | "caption_errors" | "other";
}
export type RateClipResult = {
	/** Credits refunded by this vote. */
	refunded_credits: number;
};

export interface SuggestClipTitlesParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
}
export type SuggestClipTitlesResult = {
	titles: {
		/** Hook title shown on top of the clip. */
		title: string;
		/** Pieces of the title the template highlights. */
		highlights: string[];
	}[];
};

export interface RenameClipParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
	/** Hook title shown on top of the clip. */
	title: string;
	/** Pieces of the title the template highlights. */
	highlights: string[];
}
export type RenameClipResult = {
	/** Hook title shown on top of the clip. */
	title: string;
	/** Pieces of the title the template highlights. */
	highlights: string[];
};

export interface GetNextPartParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
}
export type GetNextPartResult = {
	/** Whether `POST` makes or returns the next part. */
	available: boolean;
	/** Why it cannot be made: `SOURCE_ENDED` when less than 15 seconds of the source are left, `SOURCE_EXPIRED` when the source is no longer kept. */
	reason: "SOURCE_EXPIRED" | "SOURCE_ENDED" | null;
	/** Part number of this clip, `1` when it is not a part yet. */
	part: number;
	/** Whether the next part already exists, in which case `POST` returns it. */
	exists: boolean;
};

export interface CreateNextPartParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
}
export type CreateNextPartResult = {
	/** ID of the next part, in the same submission. */
	clip_id: string;
	/** Its edit, ready for `POST /renders` or `POST /posts`. */
	edit_id: string;
	/** Its part number. */
	part: number;
};

export interface RenderClipParams {
	/** Video ID, from `POST /videos/info` or `GET /videos`. */
	videoId: string;
	/** Submission ID. */
	submissionId: string;
	/** Clip ID. */
	clipId: string;
}
export type RenderClipResult =
	| {
			/** Render ID. */
			id: string;
			/** Edit the render was made from, for `POST /renders` or `POST /posts`. */
			edit_id: string;
			status: "completed";
			has_watermark: boolean;
			output_resolution: string;
			from_cache: true;
			/** URL to download the MP4. */
			download_url: string;
	  }
	| {
			/** Render ID, to poll with `GET /renders/{renderId}`. */
			id: string;
			/** Edit the render was made from, for `POST /renders` or `POST /posts`. */
			edit_id: string;
			status: "queued" | "waiting_quality";
			/** Whether the MP4 carries a CutPro watermark. */
			has_watermark: boolean;
			/** Output resolution, such as `1080p`. */
			output_resolution: string;
			from_cache: false;
			/** Always `null` here. Get it from `GET /renders/{renderId}/download` once completed. */
			download_url: string | null;
	  };

export interface ListMonitorsParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 50. */
	limit?: number;
	type?: "live" | "video";
	platform?: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
	/** Only monitors that are on (`true`) or stopped (`false`). */
	active?: boolean;
	/** Text to find in the channel name. */
	search?: string;
}
export type ListMonitorsResult = {
	monitors: (
		| {
				/** Monitor ID. */
				id: string;
				platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
				/** Channel handle on the platform. */
				username: string;
				/** Channel name on the platform. */
				display_name: string | null;
				avatar_url: string | null;
				/** Whether the monitor is on. It turns itself off when the balance runs out. */
				enabled: boolean;
				/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
				enabled_at: string | null;
				/** Strategy every clip uses. */
				strategy_id: string;
				/** Template applied to every clip, if any. */
				template_id: string | null;
				type: "live";
				/** Whether the channel is live now. */
				on_air: boolean;
				/** Broadcasts recorded since the channel was first monitored. */
				broadcasts_count: number;
				/** Clips from broadcasts whose recording is still kept. */
				clips_count: number;
				/** When the latest broadcast started. */
				last_broadcast_at: string | null;
				/** Cover of the latest broadcast. Expires, so do not store it. */
				thumbnail_url: string | null;
				/** Progress of the next batch, while the broadcast is on air and the monitor is on. */
				next_batch: {
					phase: "recording" | "clipping";
					/** Seconds until the window closes, `null` while clipping. */
					seconds_remaining: number | null;
				} | null;
				/** Credits the next 10-minute batch costs, after discounts. */
				batch_credits: number;
		  }
		| {
				/** Monitor ID. */
				id: string;
				platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
				/** Channel handle on the platform. */
				username: string;
				/** Channel name on the platform. */
				display_name: string | null;
				avatar_url: string | null;
				/** Whether the monitor is on. It turns itself off when the balance runs out. */
				enabled: boolean;
				/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
				enabled_at: string | null;
				/** Strategy every clip uses. */
				strategy_id: string;
				/** Template applied to every clip, if any. */
				template_id: string | null;
				type: "video";
				/** Shortest upload to clip, in seconds. */
				video_min_duration: number | null;
				/** Longest upload to clip, in seconds. */
				video_max_duration: number | null;
				/** Days an upload is clipped, `0` being Sunday. Empty means every day. */
				days_of_week: number[];
				/** `[from, to]` hour ranges an upload is clipped, in the workspace owner's timezone. */
				hours_of_day: number[][];
		  }
	)[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface CreateMonitorParams {
	/** Channel URL, such as `https://www.twitch.tv/login`. */
	channel?: string;
	/** Channel from `GET /monitors/search` or `GET /monitors/discover`, instead of `channel`. */
	creator_id?: string;
	type: "live" | "video";
	/** Whether to start monitoring right away. Defaults to `true`. */
	enabled?: boolean;
	/** Strategy to clip with. Defaults to the standard settings. */
	strategy_id?: string;
	/** Template from `GET /templates` to apply to every clip, or `null` for none. */
	template_id?: string | null;
	video_min_duration?: number | null;
	video_max_duration?: number | null;
	days_of_week?: number[];
	hours_of_day?: number[][];
}
export type CreateMonitorResult =
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "live";
			/** Whether the channel is live now. */
			on_air: boolean;
			/** Broadcasts recorded since the channel was first monitored. */
			broadcasts_count: number;
			/** Clips from broadcasts whose recording is still kept. */
			clips_count: number;
			/** When the latest broadcast started. */
			last_broadcast_at: string | null;
			/** Cover of the latest broadcast. Expires, so do not store it. */
			thumbnail_url: string | null;
			/** Progress of the next batch, while the broadcast is on air and the monitor is on. */
			next_batch: {
				phase: "recording" | "clipping";
				/** Seconds until the window closes, `null` while clipping. */
				seconds_remaining: number | null;
			} | null;
			/** Credits the next 10-minute batch costs, after discounts. */
			batch_credits: number;
	  }
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "video";
			/** Shortest upload to clip, in seconds. */
			video_min_duration: number | null;
			/** Longest upload to clip, in seconds. */
			video_max_duration: number | null;
			/** Days an upload is clipped, `0` being Sunday. Empty means every day. */
			days_of_week: number[];
			/** `[from, to]` hour ranges an upload is clipped, in the workspace owner's timezone. */
			hours_of_day: number[][];
	  };

export interface SearchChannelsParams {
	platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
	/** Channel name or handle. */
	q: string;
}
export type SearchChannelsResult = {
	channels: {
		/** Channel ID to pass to `POST /monitors`. Valid for 5 minutes on a channel nobody monitors yet. */
		creator_id: string;
		platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
		/** Channel handle on the platform. */
		username: string;
		/** Channel name on the platform. */
		display_name: string | null;
		avatar_url: string | null;
		description: string | null;
		/** Followers or subscribers on the platform. */
		followers: number;
	}[];
};

export type DiscoverLivesResult = {
	channels: {
		/** Channel ID to pass to `POST /monitors`. Valid for 5 minutes on a channel nobody monitors yet. */
		creator_id: string;
		platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
		/** Channel handle on the platform. */
		username: string;
		/** Channel name on the platform. */
		display_name: string | null;
		avatar_url: string | null;
		/** Whether this workspace already has a `live` monitor for the channel. */
		monitored: boolean;
		title: string | null;
		thumbnail_url: string | null;
		/** Current audience on the platform. */
		viewers: number;
		/** Credits the next 10-minute batch costs, after discounts. */
		batch_credits: number;
	}[];
};

export interface GetMonitorParams {
	/** Monitor ID. */
	id: string;
}
export type GetMonitorResult =
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "live";
			/** Whether the channel is live now. */
			on_air: boolean;
			/** Broadcasts recorded since the channel was first monitored. */
			broadcasts_count: number;
			/** Clips from broadcasts whose recording is still kept. */
			clips_count: number;
			/** When the latest broadcast started. */
			last_broadcast_at: string | null;
			/** Cover of the latest broadcast. Expires, so do not store it. */
			thumbnail_url: string | null;
			/** Progress of the next batch, while the broadcast is on air and the monitor is on. */
			next_batch: {
				phase: "recording" | "clipping";
				/** Seconds until the window closes, `null` while clipping. */
				seconds_remaining: number | null;
			} | null;
			/** Credits the next 10-minute batch costs, after discounts. */
			batch_credits: number;
	  }
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "video";
			/** Shortest upload to clip, in seconds. */
			video_min_duration: number | null;
			/** Longest upload to clip, in seconds. */
			video_max_duration: number | null;
			/** Days an upload is clipped, `0` being Sunday. Empty means every day. */
			days_of_week: number[];
			/** `[from, to]` hour ranges an upload is clipped, in the workspace owner's timezone. */
			hours_of_day: number[][];
	  };

export interface UpdateMonitorParams {
	/** Monitor ID. */
	id: string;
	enabled?: boolean;
	/** Strategy to clip with. Defaults to the standard settings. */
	strategy_id?: string;
	/** Template from `GET /templates` to apply to every clip, or `null` for none. */
	template_id?: string | null;
	video_min_duration?: number | null;
	video_max_duration?: number | null;
	days_of_week?: number[];
	hours_of_day?: number[][];
}
export type UpdateMonitorResult =
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "live";
			/** Whether the channel is live now. */
			on_air: boolean;
			/** Broadcasts recorded since the channel was first monitored. */
			broadcasts_count: number;
			/** Clips from broadcasts whose recording is still kept. */
			clips_count: number;
			/** When the latest broadcast started. */
			last_broadcast_at: string | null;
			/** Cover of the latest broadcast. Expires, so do not store it. */
			thumbnail_url: string | null;
			/** Progress of the next batch, while the broadcast is on air and the monitor is on. */
			next_batch: {
				phase: "recording" | "clipping";
				/** Seconds until the window closes, `null` while clipping. */
				seconds_remaining: number | null;
			} | null;
			/** Credits the next 10-minute batch costs, after discounts. */
			batch_credits: number;
	  }
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "video";
			/** Shortest upload to clip, in seconds. */
			video_min_duration: number | null;
			/** Longest upload to clip, in seconds. */
			video_max_duration: number | null;
			/** Days an upload is clipped, `0` being Sunday. Empty means every day. */
			days_of_week: number[];
			/** `[from, to]` hour ranges an upload is clipped, in the workspace owner's timezone. */
			hours_of_day: number[][];
	  };

export interface DeleteMonitorParams {
	/** Monitor ID. */
	id: string;
}
export type DeleteMonitorResult = void;

export interface DeleteMonitorsParams {
	/** Monitors to delete, up to 100. Repeated IDs count once. */
	monitor_ids: string[];
}
export type DeleteMonitorsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "MONITORING_NOT_FOUND";
	}[];
};

export interface StartMonitorParams {
	/** Monitor ID. */
	id: string;
}
export type StartMonitorResult =
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "live";
			/** Whether the channel is live now. */
			on_air: boolean;
			/** Broadcasts recorded since the channel was first monitored. */
			broadcasts_count: number;
			/** Clips from broadcasts whose recording is still kept. */
			clips_count: number;
			/** When the latest broadcast started. */
			last_broadcast_at: string | null;
			/** Cover of the latest broadcast. Expires, so do not store it. */
			thumbnail_url: string | null;
			/** Progress of the next batch, while the broadcast is on air and the monitor is on. */
			next_batch: {
				phase: "recording" | "clipping";
				/** Seconds until the window closes, `null` while clipping. */
				seconds_remaining: number | null;
			} | null;
			/** Credits the next 10-minute batch costs, after discounts. */
			batch_credits: number;
	  }
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "video";
			/** Shortest upload to clip, in seconds. */
			video_min_duration: number | null;
			/** Longest upload to clip, in seconds. */
			video_max_duration: number | null;
			/** Days an upload is clipped, `0` being Sunday. Empty means every day. */
			days_of_week: number[];
			/** `[from, to]` hour ranges an upload is clipped, in the workspace owner's timezone. */
			hours_of_day: number[][];
	  };

export interface StopMonitorParams {
	/** Monitor ID. */
	id: string;
}
export type StopMonitorResult =
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "live";
			/** Whether the channel is live now. */
			on_air: boolean;
			/** Broadcasts recorded since the channel was first monitored. */
			broadcasts_count: number;
			/** Clips from broadcasts whose recording is still kept. */
			clips_count: number;
			/** When the latest broadcast started. */
			last_broadcast_at: string | null;
			/** Cover of the latest broadcast. Expires, so do not store it. */
			thumbnail_url: string | null;
			/** Progress of the next batch, while the broadcast is on air and the monitor is on. */
			next_batch: {
				phase: "recording" | "clipping";
				/** Seconds until the window closes, `null` while clipping. */
				seconds_remaining: number | null;
			} | null;
			/** Credits the next 10-minute batch costs, after discounts. */
			batch_credits: number;
	  }
	| {
			/** Monitor ID. */
			id: string;
			platform: "youtube" | "twitch" | "kick" | "rumble" | "tiktok";
			/** Channel handle on the platform. */
			username: string;
			/** Channel name on the platform. */
			display_name: string | null;
			avatar_url: string | null;
			/** Whether the monitor is on. It turns itself off when the balance runs out. */
			enabled: boolean;
			/** When the monitor was last turned on, `null` while off. It cannot be stopped for 10 minutes after that. */
			enabled_at: string | null;
			/** Strategy every clip uses. */
			strategy_id: string;
			/** Template applied to every clip, if any. */
			template_id: string | null;
			type: "video";
			/** Shortest upload to clip, in seconds. */
			video_min_duration: number | null;
			/** Longest upload to clip, in seconds. */
			video_max_duration: number | null;
			/** Days an upload is clipped, `0` being Sunday. Empty means every day. */
			days_of_week: number[];
			/** `[from, to]` hour ranges an upload is clipped, in the workspace owner's timezone. */
			hours_of_day: number[][];
	  };

export interface ListBroadcastsParams {
	/** Monitor ID. */
	id: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only what is on air (`true`) or already ended (`false`). */
	live?: boolean;
	/** Text to find in the title or category. */
	search?: string;
	/** Only broadcasts started at or after this time. */
	started_after?: string;
	/** Only broadcasts started before this time. */
	started_before?: string;
}
export type ListBroadcastsResult = {
	broadcasts: {
		/** The platform's ID for the broadcast. */
		id: string;
		title: string;
		/** Game or category of the broadcast, empty when none. */
		category: string;
		language: string;
		is_mature: boolean;
		tags: string[];
		/** When the broadcast went on air. */
		started_at: string;
		/** When it went off air, `null` while live. */
		ended_at: string | null;
		/** Clips from this broadcast. */
		clips_count: number;
		thumbnail_url: string | null;
		/** Whether the recording was deleted, so its clips can no longer be listed or rendered. */
		recording_expired: boolean;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetBroadcastParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
}
export type GetBroadcastResult = {
	/** The platform's ID for the broadcast. */
	id: string;
	title: string;
	/** Game or category of the broadcast, empty when none. */
	category: string;
	language: string;
	is_mature: boolean;
	tags: string[];
	/** When the broadcast went on air. */
	started_at: string;
	/** When it went off air, `null` while live. */
	ended_at: string | null;
	thumbnail_url: string | null;
	/** URL to stream the recording, `null` once deleted. Expires, so do not store it. */
	play_url: string | null;
	/** Replay on the platform, once it ended and the platform keeps one. */
	source_url: string | null;
	/** Whether the recording was deleted, so its clips can no longer be listed or rendered. */
	recording_expired: boolean;
	/** Progress of the next batch, while the broadcast is on air and the monitor is on. */
	next_batch: {
		phase: "recording" | "clipping";
		/** Seconds until the window closes, `null` while clipping. */
		seconds_remaining: number | null;
	} | null;
	/** Clips from this broadcast. */
	clips_count: number;
	/** Average `rating` of its clips. */
	average_rating: number | null;
	/** Highest `rating` of its clips. */
	best_rating: number | null;
	/** Total length of the clips, in seconds. */
	clips_duration: number;
	/** Credits charged for this broadcast. */
	credits_used: number;
	/** Batches charged for this broadcast. */
	batches_count: number;
};

export interface ListBroadcastClipIdsParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
	sort?: "rating" | "duration" | "title" | "created_at";
	order?: "asc" | "desc";
	/** Lowest `rating` to include. */
	min_rating?: number;
	/** Highest `rating` to include. */
	max_rating?: number;
	/** Only clips already `posted`, `scheduled` to post, or in no post (`unposted`). */
	post?: "unposted" | "scheduled" | "posted";
	/** Text to find in the title. */
	search?: string;
}
export type ListBroadcastClipIdsResult = {
	ids: string[];
};

export interface ListBroadcastClipsParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	sort?: "rating" | "duration" | "title" | "created_at";
	order?: "asc" | "desc";
	/** Lowest `rating` to include. */
	min_rating?: number;
	/** Highest `rating` to include. */
	max_rating?: number;
	/** Only clips already `posted`, `scheduled` to post, or in no post (`unposted`). */
	post?: "unposted" | "scheduled" | "posted";
	/** Text to find in the title. */
	search?: string;
}
export type ListBroadcastClipsResult = {
	clips: {
		id: string;
		/** Title written for the clip. */
		title: string;
		/** Why the moment is worth clipping. */
		description: string | null;
		/** Score from 0 to 10 of how engaging the moment is. */
		rating: number;
		/** When the moment started airing. */
		started_at: string;
		/** When the moment finished airing. */
		ended_at: string;
		/** Start in the recording, in seconds. */
		start: number;
		/** End in the recording, in seconds. */
		end: number;
		/** Length in seconds. */
		duration: number;
		/** Thumbnail URL. Expires, so do not store it. */
		thumbnail_url: string | null;
		/** URL to stream the clip before editing. Expires, so do not store it. */
		play_url: string;
		/** Edit of the clip, once templated or rendered. Pass it to `POST /renders` or `POST /posts`. */
		edit_id: string | null;
		/** Latest finished render that matches the edit. */
		render_id: string | null;
		/** Whether a render of this clip is queued or running. */
		rendering: boolean;
		/** Whether the clip was changed in the editor. */
		edited: boolean;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface ApplyBroadcastTemplateParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
	/** Template to apply, from `GET /templates`. */
	template_id: string;
	/** Clips to apply it to. Defaults to every clip of the broadcast. */
	clip_ids?: string[];
}
export type ApplyBroadcastTemplateResult =
	| {
			/** Always `0`: no clip matched. */
			clips_count: number;
	  }
	| {
			/** Number of clips the template is being applied to. */
			clips_count: number;
	  };

export interface GetBroadcastTemplateJobParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
}
export type GetBroadcastTemplateJobResult = {
	status: "queued" | "processing" | "completed" | "failed";
	/** Clips in the batch. */
	clips_count: number;
	/** Clips that already have the template, with their `edit_id` in the clip list. */
	applied_count: number;
	failed_count: number;
	/** Clips the template failed on. Send them again in `clip_ids` to retry. */
	failed_ids: string[];
	/** When the batch started. */
	started_at: string;
};

export interface GetBroadcastClipParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
	/** Clip ID. */
	clipId: string;
}
export type GetBroadcastClipResult = {
	id: string;
	/** Title written for the clip. */
	title: string;
	/** Why the moment is worth clipping. */
	description: string | null;
	/** Score from 0 to 10 of how engaging the moment is. */
	rating: number;
	/** When the moment started airing. */
	started_at: string;
	/** When the moment finished airing. */
	ended_at: string;
	/** Start in the recording, in seconds. */
	start: number;
	/** End in the recording, in seconds. */
	end: number;
	/** Length in seconds. */
	duration: number;
	/** Thumbnail URL. Expires, so do not store it. */
	thumbnail_url: string | null;
	/** URL to stream the clip before editing. Expires, so do not store it. */
	play_url: string;
	/** Edit of the clip, once templated or rendered. Pass it to `POST /renders` or `POST /posts`. */
	edit_id: string | null;
	/** Latest finished render that matches the edit. */
	render_id: string | null;
	/** Whether a render of this clip is queued or running. */
	rendering: boolean;
	/** Whether the clip was changed in the editor. */
	edited: boolean;
};

export interface DeleteBroadcastClipParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
	/** Clip ID. */
	clipId: string;
}
export type DeleteBroadcastClipResult = void;

export interface DeleteBroadcastClipsParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
	/** Clips to delete, such as from `GET .../clips/ids`. */
	clip_ids: string[];
}
export type DeleteBroadcastClipsResult = {
	/** Clips deleted. */
	deleted_count: number;
	/** Clips kept because a post is scheduled with them. */
	kept_count: number;
};

export interface RenderBroadcastClipParams {
	/** Monitor ID. */
	id: string;
	/** Broadcast ID. */
	broadcastId: string;
	/** Clip ID. */
	clipId: string;
}
export type RenderBroadcastClipResult =
	| {
			/** Render ID. */
			id: string;
			/** Edit the render was made from, for `POST /renders` or `POST /posts`. */
			edit_id: string;
			status: "completed";
			has_watermark: boolean;
			output_resolution: string;
			from_cache: true;
			/** URL to download the file. */
			download_url: string;
	  }
	| {
			/** Render ID, to poll with `GET /renders/{renderId}`. */
			id: string;
			/** Edit the render was made from, for `POST /renders` or `POST /posts`. */
			edit_id: string;
			status: "queued" | "waiting_quality";
			has_watermark: boolean;
			output_resolution: string;
			from_cache: false;
			/** Always `null` here. Get it from `GET /renders/{renderId}/download` once completed. */
			download_url: string | null;
	  };

export interface ListStrategiesParams {
	/** Only your own (`mine`) or CutPro's ready-made ones (`public`). */
	filter?: "mine" | "public";
	/** Text to find in the name or description. */
	search?: string;
}
export type ListStrategiesResult = {
	strategies: {
		/** Strategy ID, passed as `strategy_id` to a submission or a monitor. */
		id: string;
		name: string;
		description: string | null;
		/** What the AI looks for when picking moments. */
		clip_focus: string | null;
		/** How the clip titles are written. */
		title_style: string | null;
		/** Shortest clip, in seconds. */
		clip_min_length: number;
		/** Longest clip, in seconds. */
		clip_max_length: number;
		/** Language the captions are translated into, or `null` for the spoken one. */
		translate_to: string | null;
		/** Whether this is one of CutPro's ready-made strategies, which cannot be changed. */
		is_public: boolean;
		created_at: string;
		updated_at: string;
	}[];
};

export interface CreateStrategyParams {
	/** Strategy name, unique among yours. */
	name: string;
	/** A note for you. The AI does not read it. */
	description?: string;
	/** What the AI should look for when picking moments, in your own words. */
	clip_focus?: string;
	/** How the clip titles should be written. */
	title_style?: string;
	/** Shortest clip, in seconds. */
	clip_min_length: number;
	/** Longest clip, in seconds, at least 5 more than `clip_min_length`. */
	clip_max_length: number;
	/** Language code (ISO 639-1) to translate the captions into, at an extra cost per submission. Omit to keep the spoken language. */
	translate_to?: string;
}
export type CreateStrategyResult = {
	/** Strategy ID, passed as `strategy_id` to a submission or a monitor. */
	id: string;
	name: string;
	description: string | null;
	/** What the AI looks for when picking moments. */
	clip_focus: string | null;
	/** How the clip titles are written. */
	title_style: string | null;
	/** Shortest clip, in seconds. */
	clip_min_length: number;
	/** Longest clip, in seconds. */
	clip_max_length: number;
	/** Language the captions are translated into, or `null` for the spoken one. */
	translate_to: string | null;
	/** Whether this is one of CutPro's ready-made strategies, which cannot be changed. */
	is_public: boolean;
	created_at: string;
	updated_at: string;
};

export interface GetStrategyParams {
	/** Strategy ID. */
	id: string;
}
export type GetStrategyResult = {
	/** Strategy ID, passed as `strategy_id` to a submission or a monitor. */
	id: string;
	name: string;
	description: string | null;
	/** What the AI looks for when picking moments. */
	clip_focus: string | null;
	/** How the clip titles are written. */
	title_style: string | null;
	/** Shortest clip, in seconds. */
	clip_min_length: number;
	/** Longest clip, in seconds. */
	clip_max_length: number;
	/** Language the captions are translated into, or `null` for the spoken one. */
	translate_to: string | null;
	/** Whether this is one of CutPro's ready-made strategies, which cannot be changed. */
	is_public: boolean;
	created_at: string;
	updated_at: string;
};

export interface UpdateStrategyParams {
	/** Strategy ID. */
	id: string;
	/** Strategy name, unique among yours. */
	name?: string;
	/** A note for you. The AI does not read it. */
	description?: string;
	/** What the AI should look for when picking moments, in your own words. */
	clip_focus?: string;
	/** How the clip titles should be written. */
	title_style?: string;
	/** Shortest clip, in seconds. */
	clip_min_length?: number;
	/** Longest clip, in seconds, at least 5 more than `clip_min_length`. */
	clip_max_length?: number;
	/** Language code (ISO 639-1) to translate the captions into, at an extra cost per submission. Omit to keep the spoken language. */
	translate_to?: string;
}
export type UpdateStrategyResult = {
	/** Strategy ID, passed as `strategy_id` to a submission or a monitor. */
	id: string;
	name: string;
	description: string | null;
	/** What the AI looks for when picking moments. */
	clip_focus: string | null;
	/** How the clip titles are written. */
	title_style: string | null;
	/** Shortest clip, in seconds. */
	clip_min_length: number;
	/** Longest clip, in seconds. */
	clip_max_length: number;
	/** Language the captions are translated into, or `null` for the spoken one. */
	translate_to: string | null;
	/** Whether this is one of CutPro's ready-made strategies, which cannot be changed. */
	is_public: boolean;
	created_at: string;
	updated_at: string;
};

export interface DeleteStrategyParams {
	/** Strategy ID. */
	id: string;
}
export type DeleteStrategyResult = void;

export interface DeleteStrategiesParams {
	/** Strategies to delete, up to 100. Repeated IDs count once. */
	strategy_ids: string[];
}
export type DeleteStrategiesResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "STRATEGY_NOT_FOUND" | "STRATEGY_PROTECTED" | "FORBIDDEN" | "STRATEGY_IN_USE";
	}[];
};

export interface ListTemplatesParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Text to find in the name or description. */
	search?: string;
	category?: "podcast" | "gaming" | "tutorial" | "social" | "business" | "creative" | "sports" | "music" | "news" | "custom";
	aspect_ratio?: "9:16" | "1:1" | "16:9" | "4:3" | "2:1" | "3:4";
	filter?: "mine" | "public";
	sort?: "recent" | "most_recent" | "name";
}
export type ListTemplatesResult = {
	templates: {
		/** Template ID, to pass to `apply_template`. */
		id: string;
		/** Template name. */
		name: string;
		/** What the template does. */
		description: string | null;
		/** Category, such as `gaming` or `podcast`. */
		category: string | null;
		/** Aspect ratio, such as `9:16`. */
		aspect_ratio: string | null;
		/** Whether the template adds captions. */
		auto_add_captions: boolean;
		/** Whether this is a public CutPro template. */
		is_public: boolean;
		/** Thumbnail URL. Expires, so do not store it. */
		thumbnail_url: string | null;
		/** When the template was created. */
		created_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface CreateTemplateParams {
	name: string;
	description?: string;
	category?: "podcast" | "gaming" | "tutorial" | "social" | "business" | "creative" | "sports" | "music" | "news" | "custom";
	tags?: string[];
	/** What the template applies: format, captions, framing and elements, in the editor's own field names. Start from the `document` of `GET /templates/{id}`, change what you need and send it back. `ElementPresets.ElementsVersion` is always `2`, and `ElementPresets.SubtitlePreset` is required. */
	document: {
		AspectRatio?: "9:16" | "1:1" | "16:9" | "4:3" | "2:1" | "3:4";
		Speed?: number;
		Volume?: number;
		SubtitleDisplayConfig?: {
			WordsPerGroup: number;
			MaxGapBetweenWords: number;
			RespectPunctuation?: boolean;
		};
		AutoAddCaptions?: boolean;
		SubtitleSettings?: Record<string, unknown>;
		AutoCropping?: {
			FramingMode?: "fit-slot" | "free";
			DisableCameraMotion?: boolean;
			Layouts?: ("fill" | "fit" | "split" | "reaction" | "gameplay")[];
		} | null;
		ElementPresets?: {
			Elements: Record<string, unknown>[];
			[key: string]: unknown;
		};
	};
}
export type CreateTemplateResult = {
	/** Template ID, to pass to `apply_template`. */
	id: string;
};

export interface GetTemplateParams {
	/** Template ID. */
	id: string;
}
export type GetTemplateResult = {
	/** Template ID, to pass to `apply_template`. */
	id: string;
	/** Template name. */
	name: string;
	/** What the template does. */
	description: string | null;
	/** Category, such as `gaming` or `podcast`. */
	category: string | null;
	/** Aspect ratio, such as `9:16`. */
	aspect_ratio: string | null;
	/** Whether the template adds captions. */
	auto_add_captions: boolean;
	/** Whether this is a public CutPro template. */
	is_public: boolean;
	/** Thumbnail URL. Expires, so do not store it. */
	thumbnail_url: string | null;
	/** When the template was created. */
	created_at: string;
	tags: string[];
	updated_at: string;
	/** What the template applies: format, captions, framing and elements, in the editor's own field names. Start from the `document` of `GET /templates/{id}`, change what you need and send it back. `ElementPresets.ElementsVersion` is always `2`, and `ElementPresets.SubtitlePreset` is required. */
	document: {
		AspectRatio?: "9:16" | "1:1" | "16:9" | "4:3" | "2:1" | "3:4";
		Speed?: number;
		Volume?: number;
		SubtitleDisplayConfig?: {
			WordsPerGroup: number;
			MaxGapBetweenWords: number;
			RespectPunctuation?: boolean;
		};
		AutoAddCaptions?: boolean;
		SubtitleSettings?: Record<string, unknown>;
		AutoCropping?: {
			FramingMode?: "fit-slot" | "free";
			DisableCameraMotion?: boolean;
			Layouts?: ("fill" | "fit" | "split" | "reaction" | "gameplay")[];
		} | null;
		ElementPresets?: {
			Elements: Record<string, unknown>[];
			[key: string]: unknown;
		};
	};
};

export interface UpdateTemplateParams {
	/** Template ID. */
	id: string;
	name?: string;
	description?: string;
	category?: "podcast" | "gaming" | "tutorial" | "social" | "business" | "creative" | "sports" | "music" | "news" | "custom";
	tags?: string[];
	/** What the template applies: format, captions, framing and elements, in the editor's own field names. Start from the `document` of `GET /templates/{id}`, change what you need and send it back. `ElementPresets.ElementsVersion` is always `2`, and `ElementPresets.SubtitlePreset` is required. */
	document?: {
		AspectRatio?: "9:16" | "1:1" | "16:9" | "4:3" | "2:1" | "3:4";
		Speed?: number;
		Volume?: number;
		SubtitleDisplayConfig?: {
			WordsPerGroup: number;
			MaxGapBetweenWords: number;
			RespectPunctuation?: boolean;
		};
		AutoAddCaptions?: boolean;
		SubtitleSettings?: Record<string, unknown>;
		AutoCropping?: {
			FramingMode?: "fit-slot" | "free";
			DisableCameraMotion?: boolean;
			Layouts?: ("fill" | "fit" | "split" | "reaction" | "gameplay")[];
		} | null;
		ElementPresets?: {
			Elements: Record<string, unknown>[];
			[key: string]: unknown;
		};
	};
}
export type UpdateTemplateResult = {
	success: boolean;
};

export interface DeleteTemplateParams {
	/** Template ID. */
	id: string;
}
export type DeleteTemplateResult = {
	success: boolean;
};

export interface DeleteTemplatesParams {
	/** Templates to delete, up to 100. Repeated IDs count once. */
	template_ids: string[];
}
export type DeleteTemplatesResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "TEMPLATE_NOT_FOUND";
	}[];
};

export type EditQuickstartResult = {
	manual: string;
};

export interface SearchEditLibraryParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
	kind: "music" | "sfx" | "image" | "font" | "scene";
	/** Mood, genre, title or name piece. Empty lists highlights. */
	query?: string;
}
export type SearchEditLibraryResult = {
	text: string;
};

export interface DescribeEditParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
	/** Only elements visible from this second on. */
	from?: number;
	/** Only elements visible up to this second. */
	to?: number;
	/** Only these element types. */
	kinds?: ("video" | "image" | "audio" | "shape" | "text" | "subtitle" | "group")[];
}
export type DescribeEditResult = {
	revision: string | null;
	text: string;
};

export interface GetEditElementParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Element alias from `describeEdit`. */
	element: string;
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
}
export type GetEditElementResult = {
	text: string;
};

export interface AnalyzeEditParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
	/** transcript: speech with times (query searches it); silences: stretches with no speech; scenes: shot changes; speakers: faces and who talks; audio: silence, speech, peaks or events of one element; frames: what the export shows at a few instants of the window, described, with the words spoken there; layout: the box of every element on screen at fromSeconds, in canvas px. */
	kind: "transcript" | "silences" | "scenes" | "speakers" | "audio" | "frames" | "layout";
	/** transcript: text to find. */
	query?: string;
	/** Element alias. Required by scenes and audio. */
	id?: string;
	/** Window start, timeline seconds. */
	fromSeconds?: number;
	/** Window end, timeline seconds. */
	toSeconds?: number;
	/** silences and audio: ignore shorter stretches. */
	minSeconds?: number;
	/** audio: what to measure. Default silence. */
	what?: "silence" | "speech" | "peaks" | "events";
}
export type AnalyzeEditResult = {
	text: string;
};

export interface EditSequenceParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
	/** The `revision` the commands were decided on. */
	base?: string | null;
	/** Run in order, all or nothing. */
	commands: {
		/** Command name; its fields go alongside, as edit_quickstart lists them. */
		cmd: string;
		[key: string]: unknown;
	}[];
}
export type EditSequenceResult = {
	/** The sequence's revision after the batch. */
	revision: string | null;
	/** One line per element added or changed, by alias. */
	changed: string[];
	/** Aliases of removed elements. */
	removed: string[];
	/** What each command reported, in order. */
	notes: string[];
	/** Problems the result shows on screen: off canvas, hidden or overlapping captions, out of range. */
	warnings: string[];
};

export interface PreviewEditParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
	at?: number[];
	/** Evenly spaced frames when `at` is absent. Default 6. */
	count?: number;
}
export type PreviewEditResult = {
	times: number[];
	/** Video frames still being extracted, drawn as an empty box; ask again in a few seconds. */
	missing_frames: number;
	image: {
		mime_type: "image/jpeg";
		/** Base64. */
		data: string;
	};
};

export interface StartEditJobParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
	kind: "captions" | "translation" | "silences" | "reframe" | "template" | "cutout";
	/** translation: target language code (en, es, pt...). captions: the spoken language, when known. */
	language?: string;
	/** template: template ID from list_templates. */
	template?: string;
	/** The price the first call quoted, to run a job that costs credits. */
	credits?: number;
}
export type StartEditJobResult =
	| {
			status: "quote";
			/** Call again with this as `credits` to run it. */
			credits: number;
	  }
	| {
			status: "processing";
			hint: string;
	  }
	| {
			status: "done";
			result: {
				/** The sequence's revision after the batch. */
				revision: string | null;
				/** One line per element added or changed, by alias. */
				changed: string[];
				/** Aliases of removed elements. */
				removed: string[];
				/** What each command reported, in order. */
				notes: string[];
				/** Problems the result shows on screen: off canvas, hidden or overlapping captions, out of range. */
				warnings: string[];
			};
	  };

export interface GetEditJobParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	kind: "captions" | "translation" | "silences" | "reframe" | "template" | "cutout";
	/** Sequence ID from `listEditSequences`. Default: the main sequence. */
	sequence_id?: string;
	/** translation: target language code (en, es, pt...). captions: the spoken language, when known. */
	language?: string;
}
export type GetEditJobResult = {
	status: "ready" | "processing" | "missing";
};

export interface ListEditSequencesParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
}
export type ListEditSequencesResult = {
	items: {
		/** Sequence ID. */
		id: string;
		name: string;
		aspect_ratio: "9:16" | "1:1" | "16:9" | "4:3" | "2:1" | "3:4";
		/** Length in seconds. */
		duration: number;
		/** Unresolved comment threads. */
		open_comments: number;
	}[];
};

export interface GetEditSequenceParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
}
export type GetEditSequenceResult = {
	id: string;
	name: string;
	/** The sequence's current revision. `null` only on an edit never saved since revisions exist. */
	revision: string | null;
	document: {
		AspectRatio: "9:16" | "1:1" | "16:9" | "4:3" | "2:1" | "3:4";
		Speed: number;
		Volume: number;
		SubtitleDisplayConfig: {
			WordsPerGroup: number;
			MaxGapBetweenWords: number;
			RespectPunctuation?: boolean;
		};
		SubtitleStyleMaps: {
			Hash: string;
			Look: Record<string, unknown>;
			[key: string]: unknown;
		}[];
		Elements: {
			Id: string;
			Type: "video" | "image" | "audio" | "shape" | "text" | "subtitle" | "group";
			Start: number;
			End: number;
			Track: number;
			Blend: string;
			Properties: Record<string, unknown>;
			[key: string]: unknown;
		}[];
		Tracks: {
			Hidden?: boolean;
			Muted?: boolean;
		}[];
		Cover:
			| {
					AtSeconds: number;
			  }
			| {
					MediaId: string;
			  }
			| null;
	};
};

export interface ApplyEditOpsParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** The `revision` the batch was made on. */
	base: string | null;
	/** Operations applied in order, all or none. `Op` is one of `AddElements` (`Elements`), `ReplaceElements` (`Elements`, each replacing the element with its `Id`), `RemoveElements` (`Ids`), `SetTracks` (`Tracks`, `{ Hidden, Muted }` per track), `PutSubtitleStyles` (`Styles`), `RemoveSubtitleStyles` (`Hashes`), `SetSubtitleDisplayConfig` (`Config`) and `SetSettings` (`AspectRatio`, `Speed`, `Volume`). Elements have the shape `GET /edits/{edit_id}/sequences/{sequence_id}` returns. */
	patch: {
		Ops: {
			Op: string;
			[key: string]: unknown;
		}[];
	};
}
export type ApplyEditOpsResult = {
	/** The sequence's revision now, for the next batch's `base`. */
	revision: string | null;
	/** The revision the batch was applied on, newer than the one sent when it was caught up. */
	base: string | null;
	/** What the batch changed where it landed. Empty when it changed nothing. */
	patch: {
		Ops: {
			Op: string;
			[key: string]: unknown;
		}[];
	};
};

export interface ListEditVersionsParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
}
export type ListEditVersionsResult = {
	versions: {
		/** The revision this version ended at. */
		revision: string;
		at: string;
		author:
			| {
					kind: "user";
					name: string;
					picture_url: string;
			  }
			| {
					kind: "app";
					/** The app connected by API key or MCP. */
					name: string;
			  }
			| {
					kind: "assistant";
			  };
		/** How many saves the version groups. */
		batches: number;
		/** How many saves carried each kind of operation. */
		operations: {
			AddElements: number;
			ReplaceElements: number;
			RemoveElements: number;
			SetTracks: number;
			PutSubtitleStyles: number;
			RemoveSubtitleStyles: number;
			SetSubtitleDisplayConfig: number;
			SetSettings: number;
		};
		/** The name someone gave this version. */
		name?: string;
		/** Set when this version brought an earlier revision back. */
		restored?: {
			revision: string;
			at?: string;
		};
	}[];
	/** The revision before the first listed change, which can also be read and restored. */
	start: string | null;
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetEditVersionParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** A `revision` of the sequence, from `GET /edits/{edit_id}/sequences/{sequence_id}/versions`. */
	revision: string;
}
export type GetEditVersionResult = {
	revision: string;
	document: {
		AspectRatio: "9:16" | "1:1" | "16:9" | "4:3" | "2:1" | "3:4";
		Speed: number;
		Volume: number;
		SubtitleDisplayConfig: {
			WordsPerGroup: number;
			MaxGapBetweenWords: number;
			RespectPunctuation?: boolean;
		};
		SubtitleStyleMaps: {
			Hash: string;
			Look: Record<string, unknown>;
			[key: string]: unknown;
		}[];
		Elements: {
			Id: string;
			Type: "video" | "image" | "audio" | "shape" | "text" | "subtitle" | "group";
			Start: number;
			End: number;
			Track: number;
			Blend: string;
			Properties: Record<string, unknown>;
			[key: string]: unknown;
		}[];
		Tracks: {
			Hidden?: boolean;
			Muted?: boolean;
		}[];
		Cover:
			| {
					AtSeconds: number;
			  }
			| {
					MediaId: string;
			  }
			| null;
	};
};

export interface RestoreEditVersionParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** A `revision` of the sequence, from `GET /edits/{edit_id}/sequences/{sequence_id}/versions`. */
	revision: string;
	/** The sequence's current `revision`. */
	base: string | null;
}
export type RestoreEditVersionResult = {
	/** The sequence's revision now. */
	revision: string | null;
	base: string | null;
	/** What the restore changed. Empty when the sequence already matched. */
	patch: {
		Ops: {
			Op: string;
			[key: string]: unknown;
		}[];
	};
};

export interface ListEditCommentsParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	status?: "open" | "resolved";
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
}
export type ListEditCommentsResult = {
	comments: {
		id: string;
		body: string;
		author:
			| {
					kind: "user";
					name: string;
					picture_url: string;
			  }
			| {
					kind: "app";
					/** The app connected by API key or MCP. */
					name: string;
			  }
			| {
					kind: "assistant";
			  }
			| {
					kind: "guest";
					name: string;
			  };
		/** Written with this key, so `body` can be changed. */
		mine: boolean;
		at: string;
		/** Seconds on the sequence's timeline. */
		time: number;
		end?: number;
		/** The element the comment is about. */
		element_id?: string;
		/** The sequence's revision when it was written. */
		revision?: string;
		resolved?: {
			at: string;
			/** Who resolved it. */
			by: string;
		};
		replies: {
			id: string;
			body: string;
			author:
				| {
						kind: "user";
						name: string;
						picture_url: string;
				  }
				| {
						kind: "app";
						/** The app connected by API key or MCP. */
						name: string;
				  }
				| {
						kind: "assistant";
				  }
				| {
						kind: "guest";
						name: string;
				  };
			/** Written with this key, so `body` can be changed. */
			mine: boolean;
			at: string;
		}[];
	}[];
	open: number;
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface CreateEditCommentParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** Plain text. */
	body: string;
	/** Seconds on the sequence's timeline. Required unless `parent_id` is set. */
	time?: number;
	/** End of a range, after `time`. */
	end?: number;
	/** An element the comment is about. */
	element_id?: string;
	/** Reply to this comment's thread instead of starting one. */
	parent_id?: string;
}
export type CreateEditCommentResult = {
	id: string;
};

export interface GetEditCommentParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** Comment ID, from `GET /edits/{edit_id}/sequences/{sequence_id}/comments`. */
	comment_id: string;
}
export type GetEditCommentResult = {
	id: string;
	body: string;
	author:
		| {
				kind: "user";
				name: string;
				picture_url: string;
		  }
		| {
				kind: "app";
				/** The app connected by API key or MCP. */
				name: string;
		  }
		| {
				kind: "assistant";
		  }
		| {
				kind: "guest";
				name: string;
		  };
	/** Written with this key, so `body` can be changed. */
	mine: boolean;
	at: string;
	/** Seconds on the sequence's timeline. */
	time: number;
	end?: number;
	/** The element the comment is about. */
	element_id?: string;
	/** The sequence's revision when it was written. */
	revision?: string;
	resolved?: {
		at: string;
		/** Who resolved it. */
		by: string;
	};
	replies: {
		id: string;
		body: string;
		author:
			| {
					kind: "user";
					name: string;
					picture_url: string;
			  }
			| {
					kind: "app";
					/** The app connected by API key or MCP. */
					name: string;
			  }
			| {
					kind: "assistant";
			  }
			| {
					kind: "guest";
					name: string;
			  };
		/** Written with this key, so `body` can be changed. */
		mine: boolean;
		at: string;
	}[];
};

export interface UpdateEditCommentParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** Comment ID, from `GET /edits/{edit_id}/sequences/{sequence_id}/comments`. */
	comment_id: string;
	/** Plain text. */
	body?: string;
	resolved?: boolean;
}
export type UpdateEditCommentResult = {
	id: string;
};

export interface DeleteEditCommentParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** Comment ID, from `GET /edits/{edit_id}/sequences/{sequence_id}/comments`. */
	comment_id: string;
}
export type DeleteEditCommentResult = {
	id: string;
};

export interface DeleteEditCommentsParams {
	/** Edit ID, from a clip, a render or a post item. */
	edit_id: string;
	/** Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID. */
	sequence_id: string;
	/** Comments to delete, up to 100. Repeated IDs count once. */
	comment_ids: string[];
}
export type DeleteEditCommentsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "COMMENT_NOT_FOUND" | "COMMENT_FORBIDDEN";
	}[];
};

export type GetRenderLimitsResult = {
	usage: {
		/** Renders running now. */
		active_count: number;
		/** Renders waiting to start. */
		queued_count: number;
		/** Running plus waiting renders. */
		total_pending: number;
		/** Most renders the plan runs at once. */
		max_concurrent: number;
	};
	plan: {
		/** Highest output resolution, such as `1080p`. */
		video_quality: string;
		/** Whether renders carry a CutPro watermark. */
		watermark: boolean;
		/** Whether renders get priority. */
		priority_processing: boolean;
		max_concurrent_renders: number;
		/** Hours a finished MP4 is kept before it is deleted. */
		render_expiry_hours: number;
	};
};

export interface CreateRenderParams {
	/** Edit to render, from a clip, a render or a post item. */
	edit_id: string;
	/** Video height. `1080p` and up stop at the plan's `video_quality`; `360p` to `720p` are open to every plan. A GIF takes `240p`, `320p` or `480p`; an audio file ignores it. Defaults to `1080p`. */
	resolution?: "1080p" | "1440p" | "2160p" | "360p" | "480p" | "720p" | "240p" | "320p";
	/** `mp4` (default) or `mov` for a video, `gif`, or `mp3`, `wav`, `aac`, `flac` for the audio alone. */
	format?: "mp4" | "mov" | "gif" | "mp3" | "wav" | "aac" | "flac";
	/** Video only. `h264` (default) plays everywhere; `hevc` and `av1` make smaller files that take longer. `av1` does not go in a `mov`. */
	codec?: "h264" | "hevc" | "av1";
	/** Video only. Frames per second, 30 by default; `23.976`, `29.97` and `59.94` are exactly 24000/1001, 30000/1001 and 60000/1001. */
	fps?: 30 | 23.976 | 24 | 25 | 29.97 | 50 | 59.94 | 60;
	/** Video only. `recommended` (default), `lower`, `higher`, or `custom` with `bitrate_kbps`. */
	bitrate?: "recommended" | "lower" | "higher" | "custom";
	/** A video's target in kbps (1000 to 100000), only with `bitrate: custom`. For `mp3` and `aac`, the audio bit rate: 128, 192, 256, 320, 320 by default for `mp3` and 192 for `aac`. */
	bitrate_kbps?: number;
	/** Audio file only. `44100` (default), `48000` or `96000` Hz; `mp3` stops at `48000`. */
	sample_rate?: 44100 | 48000 | 96000;
	/** Audio file only. `stereo` (default) or `mono`. */
	channels?: "stereo" | "mono";
	/** `wav` and `flac` only. Bits per sample, 16 by default for `wav` and 24 for `flac`. */
	bit_depth?: 16 | 24;
	/** Level the sound to -14 LUFS, the loudness social networks play at. On by default for `mp4` and `mov`, off for audio formats; a GIF has no sound. */
	loudness?: boolean;
}
export type CreateRenderResult =
	| {
			/** Render ID. */
			id: string;
			/** Edit the render was made from, for `POST /renders` or `POST /posts`. */
			edit_id: string;
			status: "completed";
			has_watermark: boolean;
			output_resolution: string;
			from_cache: true;
			/** URL to download the file. */
			download_url: string;
	  }
	| {
			/** Render ID, to poll with `GET /renders/{renderId}`. */
			id: string;
			/** Edit the render was made from, for `POST /renders` or `POST /posts`. */
			edit_id: string;
			status: "queued" | "waiting_quality";
			has_watermark: boolean;
			output_resolution: string;
			from_cache: false;
			/** Always `null` here. Get it from `GET /renders/{renderId}/download` once completed. */
			download_url: string | null;
	  };

export interface ListRendersParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only renders of this edit. */
	edit_id?: string;
	/** Text to find in the edit's name. */
	search?: string;
	/** Only what was created at or after this time. */
	created_after?: string;
	/** Only what was created before this time. */
	created_before?: string;
	/** Sort order. Defaults to `newest`. */
	sort?: "newest" | "oldest";
	status?: "processing" | "completed" | "failed" | "cancelled" | "expired" | "posted" | "not_posted";
}
export type ListRendersResult = {
	renders: {
		/** Render ID. */
		id: string;
		/** Edit the render was made from. It never expires, so `POST /renders` can make a fresh file from it. */
		edit_id: string;
		/** Name of the clip being rendered. */
		name: string | null;
		status: "queued" | "active" | "completed" | "failed" | "cancelled" | "expired" | "waiting_quality";
		/** Progress from 0 to 100. */
		progress: number;
		/** Output resolution, such as `1080p`. */
		output_resolution: string | null;
		/** File the render delivers, which sets the downloaded extension: `aac` downloads as `.m4a`. */
		format: "mp4" | "mov" | "gif" | "mp3" | "wav" | "aac" | "flac";
		/** When the render was queued. */
		created_at: string;
		/** When rendering started. */
		started_at: string | null;
		/** When the render finished. */
		completed_at: string | null;
		/** Video codec of an `mp4` or `mov` file. `null` for GIF and audio formats. */
		codec: "h264" | "hevc" | "av1" | null;
		/** Frames per second; `23.976`, `29.97` and `59.94` are exactly 24000/1001, 30000/1001 and 60000/1001. A GIF is always `15`. `null` for audio formats. */
		fps: 30 | 23.976 | 24 | 25 | 29.97 | 50 | 59.94 | 60 | 15 | null;
		/** Video bit rate preset of an `mp4` or `mov` file; `custom` means `bitrate_kbps` holds the target. `null` for GIF and audio formats. */
		bitrate: "recommended" | "lower" | "higher" | "custom" | null;
		/** Bit rate in kbps: the target of a video with `bitrate` set to `custom`, or the bit rate of an `mp3` or `aac` file. `null` otherwise. */
		bitrate_kbps: number | null;
		/** Audio sample rate in Hz, for audio formats. `null` for video and GIF. */
		sample_rate: 44100 | 48000 | 96000 | null;
		/** Audio channels, for audio formats. `null` for video and GIF. */
		channels: "stereo" | "mono" | null;
		/** Bits per sample of a `wav` or `flac` file. `null` for every other format. */
		bit_depth: 16 | 24 | null;
		/** Whether the sound was leveled to -14 LUFS, the loudness social networks play at. */
		loudness: boolean;
		/** Size of the file in bytes. `null` until the render completes. */
		file_size_bytes: number | null;
		/** Length of the file in seconds. `null` until the render completes. */
		duration_seconds: number | null;
		/** Whether the file carries the Cut.Pro watermark. */
		has_watermark: boolean;
		/** Sequence of the edit that was rendered. `null` for the edit's main sequence. */
		sequence_id: string | null;
		/** Why the render failed, such as `VIDEO_SOURCE_MISSING`. Only set when `status` is `failed`. */
		error_code: string | null;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface CreateBulkDownloadParams {
	/** Renders to include in the zip. */
	render_ids: string[];
}
export type CreateBulkDownloadResult = {
	id: string;
};

export interface GetBulkDownloadParams {
	jobId: string;
}
export type GetBulkDownloadResult = {
	id: string;
	status: "queued" | "active" | "completed" | "failed";
	/** Progress from 0 to 100. */
	progress: number;
	render_count: number;
	/** Zip size in bytes, once completed. */
	file_size: number | null;
	error_code: string | null;
	created_at: string;
	completed_at: string | null;
	expires_at: string;
	/** URL to download the zip, valid for one hour, once completed. The file is deleted at `expires_at`. */
	download_url: string | null;
	filename: string | null;
};

export interface GetRenderParams {
	renderId: string;
}
export type GetRenderResult = {
	/** Render ID. */
	id: string;
	/** Edit the render was made from. It never expires, so `POST /renders` can make a fresh file from it. */
	edit_id: string;
	/** Name of the clip being rendered. */
	name: string | null;
	status: "queued" | "active" | "completed" | "failed" | "cancelled" | "expired" | "waiting_quality";
	/** Progress from 0 to 100. */
	progress: number;
	/** Output resolution, such as `1080p`. */
	output_resolution: string | null;
	/** File the render delivers, which sets the downloaded extension: `aac` downloads as `.m4a`. */
	format: "mp4" | "mov" | "gif" | "mp3" | "wav" | "aac" | "flac";
	/** When the render was queued. */
	created_at: string;
	/** When rendering started. */
	started_at: string | null;
	/** When the render finished. */
	completed_at: string | null;
	/** Video codec of an `mp4` or `mov` file. `null` for GIF and audio formats. */
	codec: "h264" | "hevc" | "av1" | null;
	/** Frames per second; `23.976`, `29.97` and `59.94` are exactly 24000/1001, 30000/1001 and 60000/1001. A GIF is always `15`. `null` for audio formats. */
	fps: 30 | 23.976 | 24 | 25 | 29.97 | 50 | 59.94 | 60 | 15 | null;
	/** Video bit rate preset of an `mp4` or `mov` file; `custom` means `bitrate_kbps` holds the target. `null` for GIF and audio formats. */
	bitrate: "recommended" | "lower" | "higher" | "custom" | null;
	/** Bit rate in kbps: the target of a video with `bitrate` set to `custom`, or the bit rate of an `mp3` or `aac` file. `null` otherwise. */
	bitrate_kbps: number | null;
	/** Audio sample rate in Hz, for audio formats. `null` for video and GIF. */
	sample_rate: 44100 | 48000 | 96000 | null;
	/** Audio channels, for audio formats. `null` for video and GIF. */
	channels: "stereo" | "mono" | null;
	/** Bits per sample of a `wav` or `flac` file. `null` for every other format. */
	bit_depth: 16 | 24 | null;
	/** Whether the sound was leveled to -14 LUFS, the loudness social networks play at. */
	loudness: boolean;
	/** Size of the file in bytes. `null` until the render completes. */
	file_size_bytes: number | null;
	/** Length of the file in seconds. `null` until the render completes. */
	duration_seconds: number | null;
	/** Whether the file carries the Cut.Pro watermark. */
	has_watermark: boolean;
	/** Sequence of the edit that was rendered. `null` for the edit's main sequence. */
	sequence_id: string | null;
	/** Why the render failed, such as `VIDEO_SOURCE_MISSING`. Only set when `status` is `failed`. */
	error_code: string | null;
};

export interface DeleteRenderParams {
	renderId: string;
}
export type DeleteRenderResult = void;

export interface DeleteRendersParams {
	/** Renders to delete, up to 1000. Repeated IDs count once. */
	render_ids: string[];
}
export type DeleteRendersResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "RENDER_NOT_FOUND" | "RENDER_FORBIDDEN" | "CANCEL_FAILED";
	}[];
};

export interface DownloadRenderParams {
	renderId: string;
}
export type DownloadRenderResult = {
	/** Download URL, valid for one hour. */
	url: string;
	/** Suggested file name. */
	filename: string;
};

export interface ListConnectionsParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 50. */
	limit?: number;
	platform?:
		| "youtube"
		| "tiktok"
		| "instagram"
		| "bluesky"
		| "threads"
		| "linkedin"
		| "pinterest"
		| "facebook"
		| "twitch"
		| "kick"
		| "discord"
		| "twitter"
		| "mastodon"
		| "discordserver"
		| "slack"
		| "tumblr"
		| "dailymotion"
		| "carmedia"
		| "telegram";
	status?: "connected" | "disconnected" | "all";
	/** Only connected accounts with (`true`) or without (`false`) a missing optional permission. */
	missing_permissions?: boolean;
	/** Text to find in the username. */
	search?: string;
}
export type ListConnectionsResult = {
	connections: {
		id: string;
		/** Social network, such as `tiktok` or `youtube`. */
		platform: string;
		/** `disconnected` when the network dropped the account: posts to it fail until someone reconnects it with `POST /connections/link` and this `id`. */
		status: "connected" | "disconnected";
		/** When the network dropped the account. */
		disconnected_at: string | null;
		/** Optional permissions the person did not grant. Posting still works; reconnecting asks for them again. */
		missing_permissions: (
			| "INSTAGRAM_COMMENTS"
			| "THREADS_DELETE"
			| "THREADS_REPLIES"
			| "THREADS_SHARE_TO_INSTAGRAM"
			| "THREADS_LOCATION"
			| "FACEBOOK_BUSINESS_PAGES"
			| "FACEBOOK_PAGE_COMMENTS"
			| "FACEBOOK_MESSAGES"
			| "FACEBOOK_LIVE"
			| "INSTAGRAM_SHOPPING"
			| "INSTAGRAM_MANAGE"
			| "INSTAGRAM_LIKES"
			| "LINKEDIN_PAGES"
			| "LINKEDIN_PROFILE_LINK"
		)[];
		username: string | null;
		avatar_url: string | null;
		biography: string | null;
		followers_count: number | null;
		posts_count: number | null;
		likes_count: number | null;
		is_verified: boolean | null;
		created_at: string | null;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface DeleteConnectionsParams {
	/** Accounts to delete, up to 50. Repeated IDs count once. */
	connection_ids: string[];
}
export type DeleteConnectionsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "CONNECTION_NOT_FOUND" | "CONNECTION_FORBIDDEN";
	}[];
};

export interface DeleteConnectionParams {
	id: string;
}
export type DeleteConnectionResult = void;

export interface GetConnectionParams {
	id: string;
}
export type GetConnectionResult = {
	id: string;
	/** Social network, such as `tiktok` or `youtube`. */
	platform: string;
	/** `disconnected` when the network dropped the account: posts to it fail until someone reconnects it with `POST /connections/link` and this `id`. */
	status: "connected" | "disconnected";
	/** When the network dropped the account. */
	disconnected_at: string | null;
	/** Optional permissions the person did not grant. Posting still works; reconnecting asks for them again. */
	missing_permissions: (
		| "INSTAGRAM_COMMENTS"
		| "THREADS_DELETE"
		| "THREADS_REPLIES"
		| "THREADS_SHARE_TO_INSTAGRAM"
		| "THREADS_LOCATION"
		| "FACEBOOK_BUSINESS_PAGES"
		| "FACEBOOK_PAGE_COMMENTS"
		| "FACEBOOK_MESSAGES"
		| "FACEBOOK_LIVE"
		| "INSTAGRAM_SHOPPING"
		| "INSTAGRAM_MANAGE"
		| "INSTAGRAM_LIKES"
		| "LINKEDIN_PAGES"
		| "LINKEDIN_PROFILE_LINK"
	)[];
	username: string | null;
	avatar_url: string | null;
	biography: string | null;
	followers_count: number | null;
	posts_count: number | null;
	likes_count: number | null;
	is_verified: boolean | null;
	created_at: string | null;
};

export interface GetConnectionLinkParams {
	/** `discord` is a person's profile and `discordserver` a server to post to. Telegram connects through `POST /connections/telegram` instead. */
	platform:
		| "youtube"
		| "tiktok"
		| "instagram"
		| "bluesky"
		| "threads"
		| "linkedin"
		| "pinterest"
		| "facebook"
		| "twitch"
		| "kick"
		| "discord"
		| "twitter"
		| "mastodon"
		| "discordserver"
		| "slack"
		| "tumblr"
		| "dailymotion"
		| "carmedia";
	/** Where the browser goes when done, with `status`, `platform`, comma-separated `connection_ids`, `code` on errors and your `state` in the query. `http` only works on localhost. Defaults to cut.pro. */
	return_url?: string;
	/** Any value you want back on `return_url`, such as your client's ID. */
	state?: string;
	/** Connection to reconnect, keeping its ID and scheduled posts, instead of adding an account. */
	connection_id?: string;
	/** Mastodon only: the server the account lives on, such as `mastodon.social`. Not needed to reconnect. */
	instance?: string;
}
export type GetConnectionLinkResult = {
	/** Link to open. It works once. */
	url: string;
	/** When the link expires. */
	expires_at: string;
};

export type CreateTelegramCodeResult = {
	/** Text to post in the channel. */
	connect_code: string;
	bot_username: string;
	/** Link that adds the bot to a channel. */
	channel_url: string;
	/** Link that adds the bot to a group and sends the code. */
	group_url: string;
	/** When the code expires. */
	expires_at: string;
};

export type ConfirmTelegramConnectionResult = {
	id: string;
	/** Social network, such as `tiktok` or `youtube`. */
	platform: string;
	/** `disconnected` when the network dropped the account: posts to it fail until someone reconnects it with `POST /connections/link` and this `id`. */
	status: "connected" | "disconnected";
	/** When the network dropped the account. */
	disconnected_at: string | null;
	/** Optional permissions the person did not grant. Posting still works; reconnecting asks for them again. */
	missing_permissions: (
		| "INSTAGRAM_COMMENTS"
		| "THREADS_DELETE"
		| "THREADS_REPLIES"
		| "THREADS_SHARE_TO_INSTAGRAM"
		| "THREADS_LOCATION"
		| "FACEBOOK_BUSINESS_PAGES"
		| "FACEBOOK_PAGE_COMMENTS"
		| "FACEBOOK_MESSAGES"
		| "FACEBOOK_LIVE"
		| "INSTAGRAM_SHOPPING"
		| "INSTAGRAM_MANAGE"
		| "INSTAGRAM_LIKES"
		| "LINKEDIN_PAGES"
		| "LINKEDIN_PROFILE_LINK"
	)[];
	username: string | null;
	avatar_url: string | null;
	biography: string | null;
	followers_count: number | null;
	posts_count: number | null;
	likes_count: number | null;
	is_verified: boolean | null;
	created_at: string | null;
};

export interface CreatePostParams {
	/** What to publish: a clip, images or both, each with the accounts to post to. */
	videos: {
		/** Edit of the clip to publish, from a clip or a render. */
		edit_id?: string;
		/** Library images to publish, in order. Several make a carousel, placed after the clip when `edit_id` is also sent. */
		image_ids?: string[];
		targets: {
			/** Connection to publish to, from `GET /connections`. */
			connection_id: string;
			metadata: {
				tumblr?: {
					title?: string;
					text?: string;
					tags?: string[];
					coverImageId?: string;
				};
				slack?: {
					channelId: string;
					text?: string;
					coverImageId?: string;
				};
				dailymotion?: {
					title: string;
					description?: string;
					channel: string;
					tags?: string[];
					visibility?: "public" | "private";
					coverImageId?: string;
				};
				telegram?: {
					text?: string;
					silent?: boolean;
					coverImageId?: string;
				};
				mastodon?: {
					text?: string;
					visibility?: "public" | "unlisted" | "private";
					sensitive?: boolean;
					spoilerText?: string;
					language?: string;
					coverImageId?: string;
				};
				discordserver?: {
					channelId: string;
					text?: string;
					coverImageId?: string;
				};
				youtube?: {
					title: string;
					description?: string;
					categoryId: string;
					privacyStatus: "public" | "private" | "unlisted";
					license?: "youtube" | "creativeCommon";
					embeddable?: boolean;
					publicStatsViewable?: boolean;
					madeForKids?: boolean;
					selfDeclaredMadeForKids?: boolean;
					tags?: string[];
					notifySubscribers?: boolean;
					coverImageId?: string;
				};
				tiktok?: {
					title: string;
					photoTitle?: string;
					privacyLevel: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
					disableDuet?: boolean;
					disableComment?: boolean;
					disableStitch?: boolean;
					coverImageId?: string;
					brandContentToggle?: boolean;
					brandOrganicToggle?: boolean;
					isAigc?: boolean;
				};
				instagram?: {
					caption?: string;
					captionGroups?: {
						hook?: string[];
						emoji?: string[];
						body?: string[];
						cta?: string[];
						hashtags?: string[];
					};
					captionParts?: string[];
					captionAutoEnvelope?: boolean;
					captionTemplate?: string;
					coverUrl?: string;
					coverImageId?: string;
					thumbOffset?: number;
					shareToFeed?: boolean;
					audioName?: string;
					collaborators?: string[];
					/** Instagram handles tagged on the Reel or on each story. */
					userTags?: string[];
					trialReel?: "off" | "MANUAL" | "SS_PERFORMANCE";
					/** Posts each media as its own story, in order, instead of a Reel or feed post. A story takes `userTags`, `replyKeyword` and `replyMessage` (answered by DM to whoever replies to it); caption, cover, audio name and share to feed are not sent, and collaborators, first comment and trial are refused. Clips must last 3 to 60 seconds. */
					story?: boolean;
					firstComment?: string;
					replyKeyword?: string;
					replyMessage?: string;
				};
				facebook?: {
					description?: string;
					postType?: "reel" | "feed" | "story";
					link?: string;
					videoTitle?: string;
					coverImageId?: string;
					firstComment?: string;
					mentionPageIds?: string[];
					replyKeyword?: string;
					replyMessage?: string;
				};
				bluesky?: {
					text?: string;
					languages?: string[];
					coverImageId?: string;
				};
				threads?: {
					text?: string;
					replyControl?: "everyone" | "accounts_you_follow" | "mentioned_only";
					shareToInstagramStory?: boolean;
					locationId?: string;
					locationName?: string;
					coverImageId?: string;
					firstComment?: string;
					replyKeyword?: string;
					replyMessage?: string;
				};
				linkedin?: {
					text: string;
					visibility?: "PUBLIC" | "CONNECTIONS";
					coverImageId?: string;
				};
				pinterest?: {
					boardId: string;
					title: string;
					description: string;
					link?: string;
					coverImageUrl?: string;
					coverImageId?: string;
				};
				carmedia?: {
					title: string;
					description?: string;
					visibility?: "public";
					coverImageId?: string;
				};
				twitter?: {
					text?: string;
					replySettings?: "everyone" | "following" | "mentionedUsers";
					coverImageId?: string;
				};
			};
		}[];
	}[];
	/** When to publish, in the future. Omit to publish now. */
	scheduled_at?: string | null;
}
export type CreatePostResult = {
	id: string;
	item_count: number;
	scheduled_at: string | null;
	status: "pending" | "processing";
};

export interface ListPostsParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	status?: "pending" | "processing" | "completed" | "partial" | "failed" | "cancelled";
	platform?:
		| "youtube"
		| "tiktok"
		| "instagram"
		| "bluesky"
		| "threads"
		| "linkedin"
		| "pinterest"
		| "facebook"
		| "carmedia"
		| "twitter"
		| "telegram"
		| "mastodon"
		| "discordserver"
		| "dailymotion"
		| "tumblr"
		| "slack";
	/** Only posts that go to this account. */
	connection_id?: string;
	/** Only posts of this edit. */
	edit_id?: string;
	/** Only posts scheduled at or after this time. */
	scheduled_after?: string;
	/** Only posts scheduled before this time. */
	scheduled_before?: string;
	/** Only what was created at or after this time. */
	created_after?: string;
	/** Only what was created before this time. */
	created_before?: string;
}
export type ListPostsResult = {
	posts: {
		id: string;
		status: "pending" | "processing" | "completed" | "partial" | "failed" | "cancelled";
		scheduled_at: string | null;
		created_at: string;
		updated_at: string;
		item_count: number;
		items: {
			id: string;
			platform:
				| "youtube"
				| "tiktok"
				| "instagram"
				| "bluesky"
				| "threads"
				| "linkedin"
				| "pinterest"
				| "facebook"
				| "carmedia"
				| "twitter"
				| "telegram"
				| "mastodon"
				| "discordserver"
				| "dailymotion"
				| "tumblr"
				| "slack";
			connection_id: string;
			edit_id: string | null;
			/** Render of this item, `null` once its file is gone. `POST /renders` with the `edit_id` makes a new one. */
			render_id: string | null;
			status: "pending" | "rendering" | "publishing" | "completed" | "failed";
			published_url: string | null;
			error_code: string | null;
			/** Text and options the item was published with, in the shape `POST /posts` takes. */
			metadata: {
				tumblr?: {
					title?: string;
					text?: string;
					tags?: string[];
					coverImageId?: string;
				};
				slack?: {
					channelId?: string;
					text?: string;
					coverImageId?: string;
				};
				dailymotion?: {
					title?: string;
					description?: string;
					channel?: string;
					tags?: string[];
					visibility?: "public" | "private";
					coverImageId?: string;
				};
				telegram?: {
					text?: string;
					silent?: boolean;
					coverImageId?: string;
				};
				mastodon?: {
					text?: string;
					visibility?: "public" | "unlisted" | "private";
					sensitive?: boolean;
					spoilerText?: string;
					language?: string;
					coverImageId?: string;
				};
				discordserver?: {
					channelId?: string;
					text?: string;
					coverImageId?: string;
				};
				youtube?: {
					title?: string;
					description?: string;
					categoryId?: string;
					privacyStatus?: "public" | "private" | "unlisted";
					license?: "youtube" | "creativeCommon";
					embeddable?: boolean;
					publicStatsViewable?: boolean;
					madeForKids?: boolean;
					selfDeclaredMadeForKids?: boolean;
					tags?: string[];
					notifySubscribers?: boolean;
					coverImageId?: string;
				};
				tiktok?: {
					title?: string;
					photoTitle?: string;
					privacyLevel?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
					disableDuet?: boolean;
					disableComment?: boolean;
					disableStitch?: boolean;
					coverImageId?: string;
					brandContentToggle?: boolean;
					brandOrganicToggle?: boolean;
					isAigc?: boolean;
				};
				instagram?: {
					caption?: string;
					captionGroups?: {
						hook?: string[];
						emoji?: string[];
						body?: string[];
						cta?: string[];
						hashtags?: string[];
					};
					captionParts?: string[];
					captionAutoEnvelope?: boolean;
					captionTemplate?: string;
					coverUrl?: string;
					coverImageId?: string;
					thumbOffset?: number;
					shareToFeed?: boolean;
					audioName?: string;
					collaborators?: string[];
					/** Instagram handles tagged on the Reel or on each story. */
					userTags?: string[];
					trialReel?: "off" | "MANUAL" | "SS_PERFORMANCE";
					/** Posts each media as its own story, in order, instead of a Reel or feed post. A story takes `userTags`, `replyKeyword` and `replyMessage` (answered by DM to whoever replies to it); caption, cover, audio name and share to feed are not sent, and collaborators, first comment and trial are refused. Clips must last 3 to 60 seconds. */
					story?: boolean;
					firstComment?: string;
					replyKeyword?: string;
					replyMessage?: string;
				};
				facebook?: {
					description?: string;
					postType?: "reel" | "feed" | "story";
					link?: string;
					videoTitle?: string;
					coverImageId?: string;
					firstComment?: string;
					mentionPageIds?: string[];
					replyKeyword?: string;
					replyMessage?: string;
				};
				bluesky?: {
					text?: string;
					languages?: string[];
					coverImageId?: string;
				};
				threads?: {
					text?: string;
					replyControl?: "everyone" | "accounts_you_follow" | "mentioned_only";
					shareToInstagramStory?: boolean;
					locationId?: string;
					locationName?: string;
					coverImageId?: string;
					firstComment?: string;
					replyKeyword?: string;
					replyMessage?: string;
				};
				linkedin?: {
					text?: string;
					visibility?: "PUBLIC" | "CONNECTIONS";
					coverImageId?: string;
				};
				pinterest?: {
					boardId?: string;
					title?: string;
					description?: string;
					link?: string;
					coverImageUrl?: string;
					coverImageId?: string;
				};
				carmedia?: {
					title?: string;
					description?: string;
					visibility?: "public";
					coverImageId?: string;
				};
				twitter?: {
					text?: string;
					replySettings?: "everyone" | "following" | "mentionedUsers";
					coverImageId?: string;
				};
			} | null;
			created_at: string;
			updated_at: string;
			posted_at: string | null;
		}[];
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface WritePostDescriptionParams {
	/** Edit of the clip being posted. Its speech is the main material. */
	edit_id?: string;
	/** Images of a photo post. */
	image_ids?: string[];
	/** What the post is about, when there is no clip or as extra context. */
	title?: string;
	/** Networks the text is for, such as `tiktok`. */
	platforms: string[];
	style?: {
		tone: "auto" | "fun" | "curious" | "informative" | "provocative" | "inspiring" | "professional";
		length: "short" | "medium" | "long";
		hashtags: number;
		emojis: boolean;
		language: "auto" | "pt" | "en" | "es" | "fr" | "de" | "it";
		instructions: string;
		template: string;
	};
	/** Saved style from `GET /posts/description/presets`. */
	preset_id?: string;
	/** What to write, in your own words. It overrides the style. */
	prompt?: string;
	/** Text to rewrite with `prompt`. */
	current_text?: string;
}
export type WritePostDescriptionResult = {
	/** The description as one text, for networks that take a single caption. */
	text: string;
	/** Per network, the text of each `metadata` field for `POST /posts`. */
	fields: Record<string, Record<string, string>>;
	credits_charged: number;
};

export type ListDescriptionPresetsResult = {
	presets: {
		id: string;
		name: string;
		style: {
			tone: "auto" | "fun" | "curious" | "informative" | "provocative" | "inspiring" | "professional";
			length: "short" | "medium" | "long";
			hashtags: number;
			emojis: boolean;
			language: "auto" | "pt" | "en" | "es" | "fr" | "de" | "it";
			instructions: string;
			template: string;
		};
	}[];
	default_preset_id: string | null;
};

export interface SaveDescriptionPresetsParams {
	presets: {
		id: string;
		name: string;
		style: {
			tone: "auto" | "fun" | "curious" | "informative" | "provocative" | "inspiring" | "professional";
			length: "short" | "medium" | "long";
			hashtags: number;
			emojis: boolean;
			language: "auto" | "pt" | "en" | "es" | "fr" | "de" | "it";
			instructions: string;
			template: string;
		};
	}[];
	default_preset_id: string | null;
}
export type SaveDescriptionPresetsResult = void;

export interface ListUsedHashtagsParams {
	/** Only hashtags starting with this, with or without `#`. */
	q?: string;
}
export type ListUsedHashtagsResult = {
	hashtags: string[];
};

export type GetPostUsageResult = {
	connections: {
		connection_id: string;
		platform: string;
		used_today: number;
		/** Posts per day the plan and the network allow on the account, `-1` for no limit. */
		daily_limit: number;
		/** Posts still allowed today, `-1` for no limit. */
		remaining: number;
	}[];
};

export interface GetPostAvailabilityParams {
	/** Comma-separated connection IDs. */
	connection_ids: string;
	/** First day, as `YYYY-MM-DD`. */
	from: string;
	/** Last day, as `YYYY-MM-DD`. */
	to: string;
}
export type GetPostAvailabilityResult = {
	connections: {
		connection_id: string;
		platform: string;
		/** Posts per day the plan and the network allow on the account, `-1` for no limit. */
		daily_limit: number;
		/** Posts per day, keyed by `YYYY-MM-DD`. Days without posts are left out. */
		used_by_day: Record<string, number>;
	}[];
};

export interface GetBestPostTimeParams {
	/** Up to 10 comma-separated connection IDs. */
	connection_ids: string;
}
export type GetBestPostTimeResult = {
	connections: {
		connection_id: string;
		/** Suggested time, to pass as `scheduled_at` to `POST /posts`. */
		suggested_at: string;
		reason: "now" | "quiet";
	}[];
};

export interface GetPostParams {
	id: string;
}
export type GetPostResult = {
	id: string;
	status: "pending" | "processing" | "completed" | "partial" | "failed" | "cancelled";
	scheduled_at: string | null;
	created_at: string;
	updated_at: string;
	item_count: number;
	items: {
		id: string;
		platform:
			| "youtube"
			| "tiktok"
			| "instagram"
			| "bluesky"
			| "threads"
			| "linkedin"
			| "pinterest"
			| "facebook"
			| "carmedia"
			| "twitter"
			| "telegram"
			| "mastodon"
			| "discordserver"
			| "dailymotion"
			| "tumblr"
			| "slack";
		connection_id: string;
		edit_id: string | null;
		/** Render of this item, `null` once its file is gone. `POST /renders` with the `edit_id` makes a new one. */
		render_id: string | null;
		status: "pending" | "rendering" | "publishing" | "completed" | "failed";
		published_url: string | null;
		error_code: string | null;
		/** Text and options the item was published with, in the shape `POST /posts` takes. */
		metadata: {
			tumblr?: {
				title?: string;
				text?: string;
				tags?: string[];
				coverImageId?: string;
			};
			slack?: {
				channelId?: string;
				text?: string;
				coverImageId?: string;
			};
			dailymotion?: {
				title?: string;
				description?: string;
				channel?: string;
				tags?: string[];
				visibility?: "public" | "private";
				coverImageId?: string;
			};
			telegram?: {
				text?: string;
				silent?: boolean;
				coverImageId?: string;
			};
			mastodon?: {
				text?: string;
				visibility?: "public" | "unlisted" | "private";
				sensitive?: boolean;
				spoilerText?: string;
				language?: string;
				coverImageId?: string;
			};
			discordserver?: {
				channelId?: string;
				text?: string;
				coverImageId?: string;
			};
			youtube?: {
				title?: string;
				description?: string;
				categoryId?: string;
				privacyStatus?: "public" | "private" | "unlisted";
				license?: "youtube" | "creativeCommon";
				embeddable?: boolean;
				publicStatsViewable?: boolean;
				madeForKids?: boolean;
				selfDeclaredMadeForKids?: boolean;
				tags?: string[];
				notifySubscribers?: boolean;
				coverImageId?: string;
			};
			tiktok?: {
				title?: string;
				photoTitle?: string;
				privacyLevel?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
				disableDuet?: boolean;
				disableComment?: boolean;
				disableStitch?: boolean;
				coverImageId?: string;
				brandContentToggle?: boolean;
				brandOrganicToggle?: boolean;
				isAigc?: boolean;
			};
			instagram?: {
				caption?: string;
				captionGroups?: {
					hook?: string[];
					emoji?: string[];
					body?: string[];
					cta?: string[];
					hashtags?: string[];
				};
				captionParts?: string[];
				captionAutoEnvelope?: boolean;
				captionTemplate?: string;
				coverUrl?: string;
				coverImageId?: string;
				thumbOffset?: number;
				shareToFeed?: boolean;
				audioName?: string;
				collaborators?: string[];
				/** Instagram handles tagged on the Reel or on each story. */
				userTags?: string[];
				trialReel?: "off" | "MANUAL" | "SS_PERFORMANCE";
				/** Posts each media as its own story, in order, instead of a Reel or feed post. A story takes `userTags`, `replyKeyword` and `replyMessage` (answered by DM to whoever replies to it); caption, cover, audio name and share to feed are not sent, and collaborators, first comment and trial are refused. Clips must last 3 to 60 seconds. */
				story?: boolean;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			facebook?: {
				description?: string;
				postType?: "reel" | "feed" | "story";
				link?: string;
				videoTitle?: string;
				coverImageId?: string;
				firstComment?: string;
				mentionPageIds?: string[];
				replyKeyword?: string;
				replyMessage?: string;
			};
			bluesky?: {
				text?: string;
				languages?: string[];
				coverImageId?: string;
			};
			threads?: {
				text?: string;
				replyControl?: "everyone" | "accounts_you_follow" | "mentioned_only";
				shareToInstagramStory?: boolean;
				locationId?: string;
				locationName?: string;
				coverImageId?: string;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			linkedin?: {
				text?: string;
				visibility?: "PUBLIC" | "CONNECTIONS";
				coverImageId?: string;
			};
			pinterest?: {
				boardId?: string;
				title?: string;
				description?: string;
				link?: string;
				coverImageUrl?: string;
				coverImageId?: string;
			};
			carmedia?: {
				title?: string;
				description?: string;
				visibility?: "public";
				coverImageId?: string;
			};
			twitter?: {
				text?: string;
				replySettings?: "everyone" | "following" | "mentionedUsers";
				coverImageId?: string;
			};
		} | null;
		created_at: string;
		updated_at: string;
		posted_at: string | null;
	}[];
};

export interface CancelPostParams {
	id: string;
	/** Cancel only the items of this edit, when the post has several. */
	edit_id?: string;
}
export type CancelPostResult = void;

export interface UpdatePostParams {
	id: string;
	/** New time, at least 1 minute ahead, or `null` to publish now. Once some items went out, only a future time is taken. */
	scheduled_at?: string | null;
	items?: {
		/** Item to update, sent whole, images included. Omit to add a new item. */
		item_id?: string;
		/** Edit of the clip to publish, from a clip or a render. */
		edit_id?: string;
		/** Library images to publish, in order. Several make a carousel, placed after the clip when `edit_id` is also sent. */
		image_ids?: string[];
		connection_id: string;
		metadata: {
			tumblr?: {
				title?: string;
				text?: string;
				tags?: string[];
				coverImageId?: string;
			};
			slack?: {
				channelId: string;
				text?: string;
				coverImageId?: string;
			};
			dailymotion?: {
				title: string;
				description?: string;
				channel: string;
				tags?: string[];
				visibility?: "public" | "private";
				coverImageId?: string;
			};
			telegram?: {
				text?: string;
				silent?: boolean;
				coverImageId?: string;
			};
			mastodon?: {
				text?: string;
				visibility?: "public" | "unlisted" | "private";
				sensitive?: boolean;
				spoilerText?: string;
				language?: string;
				coverImageId?: string;
			};
			discordserver?: {
				channelId: string;
				text?: string;
				coverImageId?: string;
			};
			youtube?: {
				title: string;
				description?: string;
				categoryId: string;
				privacyStatus: "public" | "private" | "unlisted";
				license?: "youtube" | "creativeCommon";
				embeddable?: boolean;
				publicStatsViewable?: boolean;
				madeForKids?: boolean;
				selfDeclaredMadeForKids?: boolean;
				tags?: string[];
				notifySubscribers?: boolean;
				coverImageId?: string;
			};
			tiktok?: {
				title: string;
				photoTitle?: string;
				privacyLevel: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
				disableDuet?: boolean;
				disableComment?: boolean;
				disableStitch?: boolean;
				coverImageId?: string;
				brandContentToggle?: boolean;
				brandOrganicToggle?: boolean;
				isAigc?: boolean;
			};
			instagram?: {
				caption?: string;
				captionGroups?: {
					hook?: string[];
					emoji?: string[];
					body?: string[];
					cta?: string[];
					hashtags?: string[];
				};
				captionParts?: string[];
				captionAutoEnvelope?: boolean;
				captionTemplate?: string;
				coverUrl?: string;
				coverImageId?: string;
				thumbOffset?: number;
				shareToFeed?: boolean;
				audioName?: string;
				collaborators?: string[];
				/** Instagram handles tagged on the Reel or on each story. */
				userTags?: string[];
				trialReel?: "off" | "MANUAL" | "SS_PERFORMANCE";
				/** Posts each media as its own story, in order, instead of a Reel or feed post. A story takes `userTags`, `replyKeyword` and `replyMessage` (answered by DM to whoever replies to it); caption, cover, audio name and share to feed are not sent, and collaborators, first comment and trial are refused. Clips must last 3 to 60 seconds. */
				story?: boolean;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			facebook?: {
				description?: string;
				postType?: "reel" | "feed" | "story";
				link?: string;
				videoTitle?: string;
				coverImageId?: string;
				firstComment?: string;
				mentionPageIds?: string[];
				replyKeyword?: string;
				replyMessage?: string;
			};
			bluesky?: {
				text?: string;
				languages?: string[];
				coverImageId?: string;
			};
			threads?: {
				text?: string;
				replyControl?: "everyone" | "accounts_you_follow" | "mentioned_only";
				shareToInstagramStory?: boolean;
				locationId?: string;
				locationName?: string;
				coverImageId?: string;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			linkedin?: {
				text: string;
				visibility?: "PUBLIC" | "CONNECTIONS";
				coverImageId?: string;
			};
			pinterest?: {
				boardId: string;
				title: string;
				description: string;
				link?: string;
				coverImageUrl?: string;
				coverImageId?: string;
			};
			carmedia?: {
				title: string;
				description?: string;
				visibility?: "public";
				coverImageId?: string;
			};
			twitter?: {
				text?: string;
				replySettings?: "everyone" | "following" | "mentionedUsers";
				coverImageId?: string;
			};
		};
	}[];
}
export type UpdatePostResult = {
	id: string;
	status: "pending" | "processing" | "completed" | "partial" | "failed" | "cancelled";
	scheduled_at: string | null;
	created_at: string;
	updated_at: string;
	item_count: number;
	items: {
		id: string;
		platform:
			| "youtube"
			| "tiktok"
			| "instagram"
			| "bluesky"
			| "threads"
			| "linkedin"
			| "pinterest"
			| "facebook"
			| "carmedia"
			| "twitter"
			| "telegram"
			| "mastodon"
			| "discordserver"
			| "dailymotion"
			| "tumblr"
			| "slack";
		connection_id: string;
		edit_id: string | null;
		/** Render of this item, `null` once its file is gone. `POST /renders` with the `edit_id` makes a new one. */
		render_id: string | null;
		status: "pending" | "rendering" | "publishing" | "completed" | "failed";
		published_url: string | null;
		error_code: string | null;
		/** Text and options the item was published with, in the shape `POST /posts` takes. */
		metadata: {
			tumblr?: {
				title?: string;
				text?: string;
				tags?: string[];
				coverImageId?: string;
			};
			slack?: {
				channelId?: string;
				text?: string;
				coverImageId?: string;
			};
			dailymotion?: {
				title?: string;
				description?: string;
				channel?: string;
				tags?: string[];
				visibility?: "public" | "private";
				coverImageId?: string;
			};
			telegram?: {
				text?: string;
				silent?: boolean;
				coverImageId?: string;
			};
			mastodon?: {
				text?: string;
				visibility?: "public" | "unlisted" | "private";
				sensitive?: boolean;
				spoilerText?: string;
				language?: string;
				coverImageId?: string;
			};
			discordserver?: {
				channelId?: string;
				text?: string;
				coverImageId?: string;
			};
			youtube?: {
				title?: string;
				description?: string;
				categoryId?: string;
				privacyStatus?: "public" | "private" | "unlisted";
				license?: "youtube" | "creativeCommon";
				embeddable?: boolean;
				publicStatsViewable?: boolean;
				madeForKids?: boolean;
				selfDeclaredMadeForKids?: boolean;
				tags?: string[];
				notifySubscribers?: boolean;
				coverImageId?: string;
			};
			tiktok?: {
				title?: string;
				photoTitle?: string;
				privacyLevel?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
				disableDuet?: boolean;
				disableComment?: boolean;
				disableStitch?: boolean;
				coverImageId?: string;
				brandContentToggle?: boolean;
				brandOrganicToggle?: boolean;
				isAigc?: boolean;
			};
			instagram?: {
				caption?: string;
				captionGroups?: {
					hook?: string[];
					emoji?: string[];
					body?: string[];
					cta?: string[];
					hashtags?: string[];
				};
				captionParts?: string[];
				captionAutoEnvelope?: boolean;
				captionTemplate?: string;
				coverUrl?: string;
				coverImageId?: string;
				thumbOffset?: number;
				shareToFeed?: boolean;
				audioName?: string;
				collaborators?: string[];
				/** Instagram handles tagged on the Reel or on each story. */
				userTags?: string[];
				trialReel?: "off" | "MANUAL" | "SS_PERFORMANCE";
				/** Posts each media as its own story, in order, instead of a Reel or feed post. A story takes `userTags`, `replyKeyword` and `replyMessage` (answered by DM to whoever replies to it); caption, cover, audio name and share to feed are not sent, and collaborators, first comment and trial are refused. Clips must last 3 to 60 seconds. */
				story?: boolean;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			facebook?: {
				description?: string;
				postType?: "reel" | "feed" | "story";
				link?: string;
				videoTitle?: string;
				coverImageId?: string;
				firstComment?: string;
				mentionPageIds?: string[];
				replyKeyword?: string;
				replyMessage?: string;
			};
			bluesky?: {
				text?: string;
				languages?: string[];
				coverImageId?: string;
			};
			threads?: {
				text?: string;
				replyControl?: "everyone" | "accounts_you_follow" | "mentioned_only";
				shareToInstagramStory?: boolean;
				locationId?: string;
				locationName?: string;
				coverImageId?: string;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			linkedin?: {
				text?: string;
				visibility?: "PUBLIC" | "CONNECTIONS";
				coverImageId?: string;
			};
			pinterest?: {
				boardId?: string;
				title?: string;
				description?: string;
				link?: string;
				coverImageUrl?: string;
				coverImageId?: string;
			};
			carmedia?: {
				title?: string;
				description?: string;
				visibility?: "public";
				coverImageId?: string;
			};
			twitter?: {
				text?: string;
				replySettings?: "everyone" | "following" | "mentionedUsers";
				coverImageId?: string;
			};
		} | null;
		created_at: string;
		updated_at: string;
		posted_at: string | null;
	}[];
};

export interface CancelPostsParams {
	/** Posts to delete, up to 100. Repeated IDs count once. */
	post_ids: string[];
}
export type CancelPostsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "POST_NOT_FOUND";
	}[];
};

export interface ReschedulePostItemsParams {
	/** Post ID. */
	id: string;
	/** Items to move, from the post's `items`. */
	item_ids: string[];
	/** New time of the earliest item, at least 1 minute ahead. */
	scheduled_at: string;
}
export type ReschedulePostItemsResult = {
	id: string;
	status: "pending" | "processing" | "completed" | "partial" | "failed" | "cancelled";
	scheduled_at: string | null;
	created_at: string;
	updated_at: string;
	item_count: number;
	items: {
		id: string;
		platform:
			| "youtube"
			| "tiktok"
			| "instagram"
			| "bluesky"
			| "threads"
			| "linkedin"
			| "pinterest"
			| "facebook"
			| "carmedia"
			| "twitter"
			| "telegram"
			| "mastodon"
			| "discordserver"
			| "dailymotion"
			| "tumblr"
			| "slack";
		connection_id: string;
		edit_id: string | null;
		/** Render of this item, `null` once its file is gone. `POST /renders` with the `edit_id` makes a new one. */
		render_id: string | null;
		status: "pending" | "rendering" | "publishing" | "completed" | "failed";
		published_url: string | null;
		error_code: string | null;
		/** Text and options the item was published with, in the shape `POST /posts` takes. */
		metadata: {
			tumblr?: {
				title?: string;
				text?: string;
				tags?: string[];
				coverImageId?: string;
			};
			slack?: {
				channelId?: string;
				text?: string;
				coverImageId?: string;
			};
			dailymotion?: {
				title?: string;
				description?: string;
				channel?: string;
				tags?: string[];
				visibility?: "public" | "private";
				coverImageId?: string;
			};
			telegram?: {
				text?: string;
				silent?: boolean;
				coverImageId?: string;
			};
			mastodon?: {
				text?: string;
				visibility?: "public" | "unlisted" | "private";
				sensitive?: boolean;
				spoilerText?: string;
				language?: string;
				coverImageId?: string;
			};
			discordserver?: {
				channelId?: string;
				text?: string;
				coverImageId?: string;
			};
			youtube?: {
				title?: string;
				description?: string;
				categoryId?: string;
				privacyStatus?: "public" | "private" | "unlisted";
				license?: "youtube" | "creativeCommon";
				embeddable?: boolean;
				publicStatsViewable?: boolean;
				madeForKids?: boolean;
				selfDeclaredMadeForKids?: boolean;
				tags?: string[];
				notifySubscribers?: boolean;
				coverImageId?: string;
			};
			tiktok?: {
				title?: string;
				photoTitle?: string;
				privacyLevel?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
				disableDuet?: boolean;
				disableComment?: boolean;
				disableStitch?: boolean;
				coverImageId?: string;
				brandContentToggle?: boolean;
				brandOrganicToggle?: boolean;
				isAigc?: boolean;
			};
			instagram?: {
				caption?: string;
				captionGroups?: {
					hook?: string[];
					emoji?: string[];
					body?: string[];
					cta?: string[];
					hashtags?: string[];
				};
				captionParts?: string[];
				captionAutoEnvelope?: boolean;
				captionTemplate?: string;
				coverUrl?: string;
				coverImageId?: string;
				thumbOffset?: number;
				shareToFeed?: boolean;
				audioName?: string;
				collaborators?: string[];
				/** Instagram handles tagged on the Reel or on each story. */
				userTags?: string[];
				trialReel?: "off" | "MANUAL" | "SS_PERFORMANCE";
				/** Posts each media as its own story, in order, instead of a Reel or feed post. A story takes `userTags`, `replyKeyword` and `replyMessage` (answered by DM to whoever replies to it); caption, cover, audio name and share to feed are not sent, and collaborators, first comment and trial are refused. Clips must last 3 to 60 seconds. */
				story?: boolean;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			facebook?: {
				description?: string;
				postType?: "reel" | "feed" | "story";
				link?: string;
				videoTitle?: string;
				coverImageId?: string;
				firstComment?: string;
				mentionPageIds?: string[];
				replyKeyword?: string;
				replyMessage?: string;
			};
			bluesky?: {
				text?: string;
				languages?: string[];
				coverImageId?: string;
			};
			threads?: {
				text?: string;
				replyControl?: "everyone" | "accounts_you_follow" | "mentioned_only";
				shareToInstagramStory?: boolean;
				locationId?: string;
				locationName?: string;
				coverImageId?: string;
				firstComment?: string;
				replyKeyword?: string;
				replyMessage?: string;
			};
			linkedin?: {
				text?: string;
				visibility?: "PUBLIC" | "CONNECTIONS";
				coverImageId?: string;
			};
			pinterest?: {
				boardId?: string;
				title?: string;
				description?: string;
				link?: string;
				coverImageUrl?: string;
				coverImageId?: string;
			};
			carmedia?: {
				title?: string;
				description?: string;
				visibility?: "public";
				coverImageId?: string;
			};
			twitter?: {
				text?: string;
				replySettings?: "everyone" | "following" | "mentionedUsers";
				coverImageId?: string;
			};
		} | null;
		created_at: string;
		updated_at: string;
		posted_at: string | null;
	}[];
};

export interface PublishPostParams {
	id: string;
}
export type PublishPostResult = {
	id: string;
	processed: boolean;
	successful_items: number;
	failed_items: number;
};

export interface RetryPostItemParams {
	id: string;
	itemId: string;
}
export type RetryPostItemResult = {
	/** Item ID. */
	id: string;
	status: "pending";
};

export interface DeletePostItemsParams {
	id: string;
	/** Items to delete, up to 50. Repeated IDs count once. */
	item_ids: string[];
}
export type DeletePostItemsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code:
			| "ITEM_NOT_REMOVABLE"
			| "PUBLISHED_ID_MISSING"
			| "CONNECTION_NOT_FOUND"
			| "CONNECTION_INVALID"
			| "DELETE_NOT_SUPPORTED"
			| "DELETE_FAILED"
			| "DELETE_LIMIT_REACHED"
			| "PERMISSION_MISSING"
			| "POST_FORBIDDEN"
			| "ITEM_NOT_FOUND";
	}[];
};

export interface DeletePostItemParams {
	id: string;
	itemId: string;
}
export type DeletePostItemResult = {
	/** Item ID. */
	id: string;
	/** Whether that was the last item, so the whole post is now cancelled. */
	post_deleted: boolean;
};

export interface ListPostAnalyticsParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes. */
	from?: string;
	/** End, as an ISO 8601 date or time. Defaults to now. */
	to?: string;
	/** Up to 50 comma-separated connection IDs. Every account when left out. */
	connection_ids?: string;
	platform?:
		| "tiktok"
		| "instagram"
		| "facebook"
		| "threads"
		| "twitter"
		| "linkedin"
		| "bluesky"
		| "pinterest"
		| "telegram"
		| "mastodon"
		| "discordserver"
		| "dailymotion"
		| "tumblr"
		| "slack"
		| "carmedia"
		| "youtube";
	source?: "cutpro" | "external";
	format?: "video" | "short" | "reel" | "image" | "carousel" | "story" | "text";
	/** Only the post with this ID on the network. */
	external_id?: string;
	sort?: "published_at" | "views" | "likes" | "comments" | "shares" | "saves" | "engagement_rate";
	order?: "desc" | "asc";
}
export type ListPostAnalyticsResult = {
	posts: (
		| {
				/** Posted through Cut.Pro. */
				source: "cutpro";
				/** The Cut.Pro post it belongs to, for `GET /posts/{id}`. */
				post_id: string;
				/** Post ID. For a post made through Cut.Pro it is the post item's `id` from `GET /posts`. */
				id: string;
				/** Social network, such as `tiktok` or `twitter`. */
				platform: string;
				/** Account it was published on, from `GET /connections`. */
				connection_id: string;
				/** The network's own ID of the post. */
				external_id: string | null;
				/** Link to the post on the network. */
				url: string | null;
				/** Text published with the post. */
				description: string | null;
				thumbnail_url: string | null;
				/** What was published: `short` is a YouTube Short, `reel` an Instagram or Facebook Reel. `null` when it cannot be told. */
				format: "video" | "short" | "reel" | "image" | "carousel" | "story" | "text" | null;
				/** Length of a video, in seconds. */
				duration?: number;
				published_at: string | null;
				/** When the numbers were last read from the network. */
				collected_at: string | null;
				/** When they are read next: every 5 to 30 minutes on the first day, hourly in the first week, daily up to a year and weekly after. `null` when the post is no longer read. */
				next_collection_at: string | null;
				/** Current lifetime numbers. A metric the network does not report for this post is left out, never sent as 0: each network gives its own set, and Telegram, Discord and Slack give none. */
				metrics: {
					/** Times the post was seen or played, as the network counts a view. */
					views?: number;
					/** Likes or reactions. */
					likes?: number;
					/** Comments, or replies on networks that call them so. */
					comments?: number;
					/** Times it was shared or sent. */
					shares?: number;
					/** Times it was saved or bookmarked. */
					saves?: number;
					/** Distinct accounts that saw it. */
					reach?: number;
					/** Times it was shown, counting the same person again. */
					impressions?: number;
					/** Reposts to other people's feeds. */
					reposts?: number;
					/** Times it was quoted in another post. */
					quotes?: number;
					/** Interactions over reach, or over views where the network gives no reach, from 0 to 1. */
					engagement_rate?: number;
					/** Average time watched per view, in seconds. Videos only. */
					avg_watch_time?: number;
					/** Average share of the video watched per view, in percent. Above 100 when people rewatch. */
					avg_view_percent?: number;
					/** Views one hour after publishing. Measured for posts made through Cut.Pro. */
					views_first_hour?: number;
					/** Views one day after publishing. Measured for posts made through Cut.Pro. */
					views_first_day?: number;
				};
		  }
		| {
				/** Published on the network directly. */
				source: "external";
				/** Post ID. For a post made through Cut.Pro it is the post item's `id` from `GET /posts`. */
				id: string;
				/** Social network, such as `tiktok` or `twitter`. */
				platform: string;
				/** Account it was published on, from `GET /connections`. */
				connection_id: string;
				/** The network's own ID of the post. */
				external_id: string | null;
				/** Link to the post on the network. */
				url: string | null;
				/** Text published with the post. */
				description: string | null;
				thumbnail_url: string | null;
				/** What was published: `short` is a YouTube Short, `reel` an Instagram or Facebook Reel. `null` when it cannot be told. */
				format: "video" | "short" | "reel" | "image" | "carousel" | "story" | "text" | null;
				/** Length of a video, in seconds. */
				duration?: number;
				published_at: string | null;
				/** When the numbers were last read from the network. */
				collected_at: string | null;
				/** When they are read next: every 5 to 30 minutes on the first day, hourly in the first week, daily up to a year and weekly after. `null` when the post is no longer read. */
				next_collection_at: string | null;
				/** Current lifetime numbers. A metric the network does not report for this post is left out, never sent as 0: each network gives its own set, and Telegram, Discord and Slack give none. */
				metrics: {
					/** Times the post was seen or played, as the network counts a view. */
					views?: number;
					/** Likes or reactions. */
					likes?: number;
					/** Comments, or replies on networks that call them so. */
					comments?: number;
					/** Times it was shared or sent. */
					shares?: number;
					/** Times it was saved or bookmarked. */
					saves?: number;
					/** Distinct accounts that saw it. */
					reach?: number;
					/** Times it was shown, counting the same person again. */
					impressions?: number;
					/** Reposts to other people's feeds. */
					reposts?: number;
					/** Times it was quoted in another post. */
					quotes?: number;
					/** Interactions over reach, or over views where the network gives no reach, from 0 to 1. */
					engagement_rate?: number;
					/** Average time watched per view, in seconds. Videos only. */
					avg_watch_time?: number;
					/** Average share of the video watched per view, in percent. Above 100 when people rewatch. */
					avg_view_percent?: number;
					/** Views one hour after publishing. Measured for posts made through Cut.Pro. */
					views_first_hour?: number;
					/** Views one day after publishing. Measured for posts made through Cut.Pro. */
					views_first_day?: number;
				};
		  }
	)[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetPostAnalyticsParams {
	id: string;
}
export type GetPostAnalyticsResult =
	| {
			/** Posted through Cut.Pro. */
			source: "cutpro";
			/** The Cut.Pro post it belongs to, for `GET /posts/{id}`. */
			post_id: string;
			/** Post ID. For a post made through Cut.Pro it is the post item's `id` from `GET /posts`. */
			id: string;
			/** Social network, such as `tiktok` or `twitter`. */
			platform: string;
			/** Account it was published on, from `GET /connections`. */
			connection_id: string;
			/** The network's own ID of the post. */
			external_id: string | null;
			/** Link to the post on the network. */
			url: string | null;
			/** Text published with the post. */
			description: string | null;
			thumbnail_url: string | null;
			/** What was published: `short` is a YouTube Short, `reel` an Instagram or Facebook Reel. `null` when it cannot be told. */
			format: "video" | "short" | "reel" | "image" | "carousel" | "story" | "text" | null;
			/** Length of a video, in seconds. */
			duration?: number;
			published_at: string | null;
			/** When the numbers were last read from the network. */
			collected_at: string | null;
			/** When they are read next: every 5 to 30 minutes on the first day, hourly in the first week, daily up to a year and weekly after. `null` when the post is no longer read. */
			next_collection_at: string | null;
			metrics: {
				/** Times the post was seen or played, as the network counts a view. */
				views?: number;
				/** Likes or reactions. */
				likes?: number;
				/** Comments, or replies on networks that call them so. */
				comments?: number;
				/** Times it was shared or sent. */
				shares?: number;
				/** Times it was saved or bookmarked. */
				saves?: number;
				/** Distinct accounts that saw it. */
				reach?: number;
				/** Times it was shown, counting the same person again. */
				impressions?: number;
				/** Reposts to other people's feeds. */
				reposts?: number;
				/** Times it was quoted in another post. */
				quotes?: number;
				/** Interactions over reach, or over views where the network gives no reach, from 0 to 1. */
				engagement_rate?: number;
				/** Average time watched per view, in seconds. Videos only. */
				avg_watch_time?: number;
				/** Average share of the video watched per view, in percent. Above 100 when people rewatch. */
				avg_view_percent?: number;
				/** Views one hour after publishing. Measured for posts made through Cut.Pro. */
				views_first_hour?: number;
				/** Views one day after publishing. Measured for posts made through Cut.Pro. */
				views_first_day?: number;
				/** Total time watched across all views, in seconds. */
				watch_time?: number;
				/** Subscribers or followers the post brought in. */
				subscribers_gained?: number;
			};
			/** Audience retention curve of a video. Only where the network gives one, today Facebook. */
			retention?: {
				second: number;
				/** Share of viewers still watching at that second, from 0 to 1. */
				ratio: number;
			}[];
			/** Views by where they came from, keyed by the network's own source name, such as `YT_SEARCH`. Only on YouTube. */
			traffic_sources?: Record<string, number>;
			/** Lifetime totals over time since publishing: the gap between two points is what the post gained in between. */
			growth: {
				/** Start of the hour, in the first 48 hours after publishing, or of the day after that. */
				at: string;
				/** Views at the end of the period. */
				views?: number;
				/** Likes at the end of the period. */
				likes?: number;
				/** Comments at the end of the period. */
				comments?: number;
				/** Shares at the end of the period. */
				shares?: number;
				/** Saves at the end of the period. */
				saves?: number;
			}[];
	  }
	| {
			/** Published on the network directly. */
			source: "external";
			/** Post ID. For a post made through Cut.Pro it is the post item's `id` from `GET /posts`. */
			id: string;
			/** Social network, such as `tiktok` or `twitter`. */
			platform: string;
			/** Account it was published on, from `GET /connections`. */
			connection_id: string;
			/** The network's own ID of the post. */
			external_id: string | null;
			/** Link to the post on the network. */
			url: string | null;
			/** Text published with the post. */
			description: string | null;
			thumbnail_url: string | null;
			/** What was published: `short` is a YouTube Short, `reel` an Instagram or Facebook Reel. `null` when it cannot be told. */
			format: "video" | "short" | "reel" | "image" | "carousel" | "story" | "text" | null;
			/** Length of a video, in seconds. */
			duration?: number;
			published_at: string | null;
			/** When the numbers were last read from the network. */
			collected_at: string | null;
			/** When they are read next: every 5 to 30 minutes on the first day, hourly in the first week, daily up to a year and weekly after. `null` when the post is no longer read. */
			next_collection_at: string | null;
			metrics: {
				/** Times the post was seen or played, as the network counts a view. */
				views?: number;
				/** Likes or reactions. */
				likes?: number;
				/** Comments, or replies on networks that call them so. */
				comments?: number;
				/** Times it was shared or sent. */
				shares?: number;
				/** Times it was saved or bookmarked. */
				saves?: number;
				/** Distinct accounts that saw it. */
				reach?: number;
				/** Times it was shown, counting the same person again. */
				impressions?: number;
				/** Reposts to other people's feeds. */
				reposts?: number;
				/** Times it was quoted in another post. */
				quotes?: number;
				/** Interactions over reach, or over views where the network gives no reach, from 0 to 1. */
				engagement_rate?: number;
				/** Average time watched per view, in seconds. Videos only. */
				avg_watch_time?: number;
				/** Average share of the video watched per view, in percent. Above 100 when people rewatch. */
				avg_view_percent?: number;
				/** Views one hour after publishing. Measured for posts made through Cut.Pro. */
				views_first_hour?: number;
				/** Views one day after publishing. Measured for posts made through Cut.Pro. */
				views_first_day?: number;
				/** Total time watched across all views, in seconds. */
				watch_time?: number;
				/** Subscribers or followers the post brought in. */
				subscribers_gained?: number;
			};
			/** Audience retention curve of a video. Only where the network gives one, today Facebook. */
			retention?: {
				second: number;
				/** Share of viewers still watching at that second, from 0 to 1. */
				ratio: number;
			}[];
			/** Views by where they came from, keyed by the network's own source name, such as `YT_SEARCH`. Only on YouTube. */
			traffic_sources?: Record<string, number>;
			/** Lifetime totals over time since publishing: the gap between two points is what the post gained in between. */
			growth: {
				/** Start of the hour, in the first 48 hours after publishing, or of the day after that. */
				at: string;
				/** Views at the end of the period. */
				views?: number;
				/** Likes at the end of the period. */
				likes?: number;
				/** Comments at the end of the period. */
				comments?: number;
				/** Shares at the end of the period. */
				shares?: number;
				/** Saves at the end of the period. */
				saves?: number;
			}[];
	  };

export interface RefreshPostAnalyticsParams {
	id: string;
}
export type RefreshPostAnalyticsResult = {
	id: string;
	/** When the numbers will be read. */
	next_collection_at: string;
};

export interface ListAccountAnalyticsParams {
	/** Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes. */
	from?: string;
	/** End, as an ISO 8601 date or time. Defaults to now. */
	to?: string;
	/** Up to 50 comma-separated connection IDs. Every account when left out. */
	connection_ids?: string;
	platform?:
		| "tiktok"
		| "instagram"
		| "facebook"
		| "threads"
		| "twitter"
		| "linkedin"
		| "bluesky"
		| "pinterest"
		| "telegram"
		| "mastodon"
		| "discordserver"
		| "dailymotion"
		| "tumblr"
		| "slack"
		| "carmedia"
		| "youtube"
		| "twitch"
		| "kick";
}
export type ListAccountAnalyticsResult = {
	accounts: {
		connection_id: string;
		/** Social network or live platform, such as `instagram` or `twitch`. */
		platform: string;
		username: string | null;
		/** Followers, subscribers or members, as the network counts them. */
		followers: number | null;
		following: number | null;
		/** Posts on the account, as the network counts them. */
		posts: number | null;
		/** Likes the account received over its lifetime, where the network counts them. */
		likes: number | null;
		/** When the account's numbers were last read. They are read daily. */
		collected_at: string | null;
		/** What a post on this account usually does, to tell a weak post from a normal one. Left out until there are five posts to measure. */
		typical: {
			/** Posts the medians come from: those published 3 to 90 days ago with views, within your plan's analytics history. */
			posts?: number;
			/** Median lifetime views of those posts. */
			views?: number;
			/** Median engagement rate of those posts, from 0 to 1. */
			engagement_rate?: number;
			/** Views a post made through Cut.Pro usually has one hour after publishing. */
			views_first_hour?: number;
			/** Views a post made through Cut.Pro usually has one day after publishing. */
			views_first_day?: number;
		};
		period: {
			/** Followers at the end of the period minus at the start. Can be negative. */
			followers_gained?: number;
			/** Views gained in the period, by every post, whenever it was published. */
			views: number;
			likes: number;
			comments: number;
			shares: number;
			/** Posts published in the period. */
			published: number;
		};
	}[];
};

export interface GetAccountAnalyticsParams {
	/** Connection ID. */
	id: string;
	/** Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes. */
	from?: string;
	/** End, as an ISO 8601 date or time. Defaults to now. */
	to?: string;
	interval?: "day" | "week" | "month";
}
export type GetAccountAnalyticsResult = {
	connection_id: string;
	/** Social network or live platform, such as `instagram` or `twitch`. */
	platform: string;
	username: string | null;
	/** Followers, subscribers or members, as the network counts them. */
	followers: number | null;
	following: number | null;
	/** Posts on the account, as the network counts them. */
	posts: number | null;
	/** Likes the account received over its lifetime, where the network counts them. */
	likes: number | null;
	/** When the account's numbers were last read. They are read daily. */
	collected_at: string | null;
	/** What a post on this account usually does, to tell a weak post from a normal one. Left out until there are five posts to measure. */
	typical: {
		/** Posts the medians come from: those published 3 to 90 days ago with views, within your plan's analytics history. */
		posts?: number;
		/** Median lifetime views of those posts. */
		views?: number;
		/** Median engagement rate of those posts, from 0 to 1. */
		engagement_rate?: number;
		/** Views a post made through Cut.Pro usually has one hour after publishing. */
		views_first_hour?: number;
		/** Views a post made through Cut.Pro usually has one day after publishing. */
		views_first_day?: number;
	};
	period: {
		/** Followers at the end of the period minus at the start. Can be negative. */
		followers_gained?: number;
		/** Views gained in the period, by every post, whenever it was published. */
		views: number;
		likes: number;
		comments: number;
		shares: number;
		/** Posts published in the period. */
		published: number;
	};
	growth: {
		/** First day of the period. Weeks start on Monday, in UTC. */
		at: string;
		/** Followers at the end of the period. */
		followers?: number;
		/** Views gained in the period, by every post, whenever it was published. */
		views: number;
		likes: number;
		comments: number;
		shares: number;
		/** Posts published in the period. */
		published: number;
	}[];
};

export interface RefreshAccountAnalyticsParams {
	/** Connection ID. */
	id: string;
}
export type RefreshAccountAnalyticsResult = {
	refreshed: boolean;
	collected_at: string | null;
};

export interface GetAnalyticsSummaryParams {
	/** Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes. */
	from?: string;
	/** End, as an ISO 8601 date or time. Defaults to now. */
	to?: string;
	/** Up to 50 comma-separated connection IDs. Every account when left out. */
	connection_ids?: string;
	platform?:
		| "tiktok"
		| "instagram"
		| "facebook"
		| "threads"
		| "twitter"
		| "linkedin"
		| "bluesky"
		| "pinterest"
		| "telegram"
		| "mastodon"
		| "discordserver"
		| "dailymotion"
		| "tumblr"
		| "slack"
		| "carmedia"
		| "youtube"
		| "twitch"
		| "kick";
	source?: "cutpro" | "external";
}
export type GetAnalyticsSummaryResult = {
	from: string;
	to: string;
	totals: {
		/** Views gained in the period, by every post, whenever it was published. */
		views: number;
		likes: number;
		comments: number;
		shares: number;
		/** Posts published in the period. */
		published: number;
		followers_gained: number;
	};
	/** The same numbers for the period of the same length right before. */
	previous: {
		/** Views gained in the period, by every post, whenever it was published. */
		views: number;
		likes: number;
		comments: number;
		shares: number;
		/** Posts published in the period. */
		published: number;
		followers_gained: number;
	};
	platforms: {
		platform: string;
		/** Views gained in the period, by every post, whenever it was published. */
		views: number;
		likes: number;
		comments: number;
		shares: number;
		/** Posts published in the period. */
		published: number;
	}[];
	daily: {
		/** Day, in UTC. */
		at: string;
		/** Views gained in the period, by every post, whenever it was published. */
		views: number;
		likes: number;
		comments: number;
		shares: number;
		/** Posts published in the period. */
		published: number;
	}[];
	top_posts: {
		/** Views it gained in the period. */
		views_gained: number;
		post:
			| {
					/** Posted through Cut.Pro. */
					source: "cutpro";
					/** The Cut.Pro post it belongs to, for `GET /posts/{id}`. */
					post_id: string;
					/** Post ID. For a post made through Cut.Pro it is the post item's `id` from `GET /posts`. */
					id: string;
					/** Social network, such as `tiktok` or `twitter`. */
					platform: string;
					/** Account it was published on, from `GET /connections`. */
					connection_id: string;
					/** The network's own ID of the post. */
					external_id: string | null;
					/** Link to the post on the network. */
					url: string | null;
					/** Text published with the post. */
					description: string | null;
					thumbnail_url: string | null;
					/** What was published: `short` is a YouTube Short, `reel` an Instagram or Facebook Reel. `null` when it cannot be told. */
					format: "video" | "short" | "reel" | "image" | "carousel" | "story" | "text" | null;
					/** Length of a video, in seconds. */
					duration?: number;
					published_at: string | null;
					/** When the numbers were last read from the network. */
					collected_at: string | null;
					/** When they are read next: every 5 to 30 minutes on the first day, hourly in the first week, daily up to a year and weekly after. `null` when the post is no longer read. */
					next_collection_at: string | null;
					/** Current lifetime numbers. A metric the network does not report for this post is left out, never sent as 0: each network gives its own set, and Telegram, Discord and Slack give none. */
					metrics: {
						/** Times the post was seen or played, as the network counts a view. */
						views?: number;
						/** Likes or reactions. */
						likes?: number;
						/** Comments, or replies on networks that call them so. */
						comments?: number;
						/** Times it was shared or sent. */
						shares?: number;
						/** Times it was saved or bookmarked. */
						saves?: number;
						/** Distinct accounts that saw it. */
						reach?: number;
						/** Times it was shown, counting the same person again. */
						impressions?: number;
						/** Reposts to other people's feeds. */
						reposts?: number;
						/** Times it was quoted in another post. */
						quotes?: number;
						/** Interactions over reach, or over views where the network gives no reach, from 0 to 1. */
						engagement_rate?: number;
						/** Average time watched per view, in seconds. Videos only. */
						avg_watch_time?: number;
						/** Average share of the video watched per view, in percent. Above 100 when people rewatch. */
						avg_view_percent?: number;
						/** Views one hour after publishing. Measured for posts made through Cut.Pro. */
						views_first_hour?: number;
						/** Views one day after publishing. Measured for posts made through Cut.Pro. */
						views_first_day?: number;
					};
			  }
			| {
					/** Published on the network directly. */
					source: "external";
					/** Post ID. For a post made through Cut.Pro it is the post item's `id` from `GET /posts`. */
					id: string;
					/** Social network, such as `tiktok` or `twitter`. */
					platform: string;
					/** Account it was published on, from `GET /connections`. */
					connection_id: string;
					/** The network's own ID of the post. */
					external_id: string | null;
					/** Link to the post on the network. */
					url: string | null;
					/** Text published with the post. */
					description: string | null;
					thumbnail_url: string | null;
					/** What was published: `short` is a YouTube Short, `reel` an Instagram or Facebook Reel. `null` when it cannot be told. */
					format: "video" | "short" | "reel" | "image" | "carousel" | "story" | "text" | null;
					/** Length of a video, in seconds. */
					duration?: number;
					published_at: string | null;
					/** When the numbers were last read from the network. */
					collected_at: string | null;
					/** When they are read next: every 5 to 30 minutes on the first day, hourly in the first week, daily up to a year and weekly after. `null` when the post is no longer read. */
					next_collection_at: string | null;
					/** Current lifetime numbers. A metric the network does not report for this post is left out, never sent as 0: each network gives its own set, and Telegram, Discord and Slack give none. */
					metrics: {
						/** Times the post was seen or played, as the network counts a view. */
						views?: number;
						/** Likes or reactions. */
						likes?: number;
						/** Comments, or replies on networks that call them so. */
						comments?: number;
						/** Times it was shared or sent. */
						shares?: number;
						/** Times it was saved or bookmarked. */
						saves?: number;
						/** Distinct accounts that saw it. */
						reach?: number;
						/** Times it was shown, counting the same person again. */
						impressions?: number;
						/** Reposts to other people's feeds. */
						reposts?: number;
						/** Times it was quoted in another post. */
						quotes?: number;
						/** Interactions over reach, or over views where the network gives no reach, from 0 to 1. */
						engagement_rate?: number;
						/** Average time watched per view, in seconds. Videos only. */
						avg_watch_time?: number;
						/** Average share of the video watched per view, in percent. Above 100 when people rewatch. */
						avg_view_percent?: number;
						/** Views one hour after publishing. Measured for posts made through Cut.Pro. */
						views_first_hour?: number;
						/** Views one day after publishing. Measured for posts made through Cut.Pro. */
						views_first_day?: number;
					};
			  };
	}[];
};

export interface GetAnalyticsBreakdownParams {
	/** How to group the posts. `duration` groups videos only. */
	by: "weekday" | "hour" | "platform" | "format" | "duration";
	/** Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes. */
	from?: string;
	/** End, as an ISO 8601 date or time. Defaults to now. */
	to?: string;
	/** Up to 50 comma-separated connection IDs. Every account when left out. */
	connection_ids?: string;
	platform?:
		| "tiktok"
		| "instagram"
		| "facebook"
		| "threads"
		| "twitter"
		| "linkedin"
		| "bluesky"
		| "pinterest"
		| "telegram"
		| "mastodon"
		| "discordserver"
		| "dailymotion"
		| "tumblr"
		| "slack"
		| "carmedia"
		| "youtube"
		| "twitch"
		| "kick";
	source?: "cutpro" | "external";
}
export type GetAnalyticsBreakdownResult = {
	by: "weekday" | "hour" | "platform" | "format" | "duration";
	groups: {
		/** The group: a weekday such as `monday`, an hour from `00` to `23`, a network, a format such as `carousel` or `unknown`, or a video length in seconds such as `15-30`, `180+` or `unknown`. */
		key: string;
		/** Posts in the group. */
		posts: number;
		/** Views of the posts in the group. Left out when no post in it reports views. */
		views?: number;
		/** Average views per post that reports views. */
		avg_views?: number;
		/** Average engagement rate of those posts, from 0 to 1. */
		avg_engagement_rate?: number;
	}[];
};

export interface CreateTranscriptionUploadParams {
	/** Original file name. Its extension decides whether it is audio or video. */
	file_name: string;
	/** File size in bytes. */
	file_size: number;
	/** MIME type, `audio/mpeg` or `video/mp4` by default. The PUT must send the same `Content-Type`. */
	content_type?: string;
}
export type CreateTranscriptionUploadResult = {
	/** Media ID to pass to `POST /transcriptions`. */
	media_id: string;
	kind: "video" | "audio";
	/** URL to PUT the raw bytes to. */
	upload_url: string;
	/** Seconds until `upload_url` expires. */
	expires_in: number;
};

export interface CreateTranscriptionParams {
	/** Media from `POST /transcriptions/upload`, or one already in your library. */
	media_id: string;
	/** Whether to identify who speaks on each cue, at an extra cost. On a file already transcribed without it, the audio runs again. */
	speaker_labels?: boolean;
	/** Spoken language, such as `pt`. Detected when left out, but set it on short clips, where detection can confuse close languages. */
	source_language?: string;
	/** Original file name, used as the title. Required for a file just uploaded. */
	file_name?: string;
	/** Size in bytes. Required for a file just uploaded. */
	file_size?: number;
	/** Duration in seconds, used only when the file cannot be measured. */
	duration?: number;
	/** MIME type of the uploaded file. */
	content_type?: string;
}
export type CreateTranscriptionResult =
	| {
			id: string;
			status: "ready" | "no_speech";
			credits_charged: number;
	  }
	| {
			id: string;
			status: "processing";
			/** Credits charged for the job. */
			credits_charged: number;
	  };

export interface ListTranscriptionsParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only jobs in this state. */
	status?: "processing" | "ready" | "failed" | "no_speech";
	/** Only this spoken language, such as `pt`. */
	language?: string;
	/** Text to find in the title. */
	search?: string;
	/** Only what was created at or after this time. */
	created_after?: string;
	/** Only what was created before this time. */
	created_before?: string;
}
export type ListTranscriptionsResult = {
	transcriptions: {
		/** Transcription ID. */
		id: string;
		/** Media that was transcribed, reusable to run the same file again. */
		media_id: string;
		/** Title, taken from the file name. */
		title: string;
		/** Duration of the audio in seconds, which is what was billed. */
		duration_seconds: number;
		status: "processing" | "ready" | "failed" | "no_speech";
		/** Spoken language, such as `pt`. */
		language: string | null;
		/** Whether speakers were identified. */
		speaker_labels: boolean;
		/** Number of speakers found, when `speaker_labels` is `true`. */
		speaker_count: number | null;
		/** Credits taken from the balance, `0` during free usage. */
		credits_charged: number;
		media_type: "image" | "video" | "audio" | "font";
		/** When the job was created. */
		created_at: string;
		/** When the job finished. */
		completed_at: string | null;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface ImportTranscriptionParams {
	/** Link to the video. */
	url: string;
	/** Whether to identify who speaks on each cue, at an extra cost. */
	speaker_labels?: boolean;
	/** Spoken language, such as `pt`. Detected when left out. */
	source_language?: string;
}
export type ImportTranscriptionResult = {
	/** Transcription ID, to poll with `GET /transcriptions/{transcriptionId}`. */
	id: string;
	status: "processing";
	credits_charged: number;
};

export interface GetTranscriptionParams {
	transcriptionId: string;
}
export type GetTranscriptionResult = {
	/** Transcription ID. */
	id: string;
	/** Media that was transcribed, reusable to run the same file again. */
	media_id: string;
	/** Title, taken from the file name. */
	title: string;
	/** Duration of the audio in seconds, which is what was billed. */
	duration_seconds: number;
	status: "processing" | "ready" | "failed" | "no_speech";
	/** Spoken language, such as `pt`. */
	language: string | null;
	/** Whether speakers were identified. */
	speaker_labels: boolean;
	/** Number of speakers found, when `speaker_labels` is `true`. */
	speaker_count: number | null;
	/** Credits taken from the balance, `0` during free usage. */
	credits_charged: number;
	media_type: "image" | "video" | "audio" | "font";
	/** When the job was created. */
	created_at: string;
	/** When the job finished. */
	completed_at: string | null;
};

export interface DeleteTranscriptionParams {
	transcriptionId: string;
}
export type DeleteTranscriptionResult = void;

export interface GetTranscriptionCuesParams {
	transcriptionId: string;
}
export type GetTranscriptionCuesResult = {
	/** Language the audio was transcribed as. */
	language: string | null;
	speaker_labels: boolean;
	cues: {
		/** Start, in seconds from the start of the audio. */
		start: number;
		/** End, in seconds from the start of the audio. */
		end: number;
		text: string;
		/** Speaker label, such as `A`, when `speaker_labels` was on. */
		speaker: string | null;
	}[];
};

export interface UpdateTranscriptionCuesParams {
	transcriptionId: string;
	/** Corrected text of every cue, in the order of `GET .../transcript`. A different count answers `409 TRANSCRIPTION_CHANGED`. */
	cues: {
		text: string;
	}[];
}
export type UpdateTranscriptionCuesResult = void;

export interface DownloadTranscriptionParams {
	transcriptionId: string;
	format?: "srt" | "vtt" | "txt";
	/** Whether to write speaker names, when `speaker_labels` was on. Defaults to `true`. */
	speakers?: boolean;
}
export type DownloadTranscriptionResult = string;

export interface DeleteTranscriptionsParams {
	/** Transcriptions to delete, up to 1000. Repeated IDs count once. */
	transcription_ids: string[];
}
export type DeleteTranscriptionsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "TRANSCRIPTION_NOT_FOUND";
	}[];
};

export type GetPersonaCatalogResult = {
	/** Trait group (the keys of `chips`) to the options it accepts. */
	chip_options: Record<string, string[]>;
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	default_chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Trait groups that still apply with face photos, where the photos decide the rest. In them, `photo` keeps the trait as the photos show it. */
	face_photo_groups: string[];
	/** Most reference photos one persona accepts. */
	max_face_photos: number;
	/** Values `style` accepts in `GET /personas/swap/quote` and `POST /personas/{id}/videos`. */
	video_styles: (
		| "cel"
		| "felt"
		| "yarn"
		| "sketch"
		| "toy"
		| "grotesque"
		| "painterly"
		| "graphic"
		| "gouache"
		| "sculptural"
		| "lowpoly"
		| "toon"
		| "cinematic"
		| "flat"
		| "neon"
		| "editorial"
		| "comic"
		| "pixel"
		| "plush"
		| "embroidery"
		| "mosaic"
		| "stainedglass"
		| "chalk"
		| "silent"
		| "thermal"
		| "hologram"
	)[];
	pricing: {
		/** One persona photo from traits only. */
		photo_credits: number;
		/** One persona photo made from reference photos, and every one-line edit (`note`) of an existing photo. */
		photo_with_references_credits: number;
		/** One photo of a saved persona in a scene (`POST /personas/{id}/shots`); a `style` doubles it. */
		scene_photo_credits: number;
		/** Per second of the source at `quality: economy`. */
		video_economy_credits_per_second: number;
		/** Per second of the source at `quality: standard`. */
		video_standard_credits_per_second: number;
		/** Longest source billed at the short rate of `quality: high`. */
		video_short_max_seconds: number;
		/** Per second of a source up to `video_short_max_seconds`, at `quality: high`. */
		video_short_credits_per_second: number;
		/** Longest source billed at the mid rate of `quality: high`. */
		video_mid_max_seconds: number;
		/** Per second of a source between `video_short_max_seconds` and `video_mid_max_seconds`, at `quality: high`. */
		video_mid_credits_per_second: number;
		/** Per second of the whole source when it is longer than `video_mid_max_seconds`, at `quality: high`. */
		video_long_credits_per_second: number;
	};
	video_limits: {
		min_seconds: number;
		/** Longest source at `quality: high`. */
		max_seconds: number;
		/** Tighter limits that apply at `quality: standard` and `quality: economy`, on top of the ones here. */
		standard: {
			max_seconds: number;
			/** Bytes. */
			max_file_size: number;
			extensions: string[];
		};
		/** Bytes. */
		max_file_size: number;
		/** Smallest width and height, in pixels. */
		min_side: number;
		/** Largest width and height, in pixels. */
		max_side: number;
		extensions: string[];
	};
};

export interface ListPersonaPresetsParams {
	/** Only this group. */
	category?: "weird" | "cartoon" | "creator" | "influencers";
	/** Only the ones you starred (`true`) or did not (`false`). */
	favorite?: boolean;
	/** Text to find in the name. */
	search?: string;
}
export type ListPersonaPresetsResult = {
	presets: {
		id: string;
		name: string;
		/** Group of the character. `cartoon` is a live-action take on a cartoon look. */
		category: "weird" | "cartoon" | "creator" | "influencers";
		favorite: boolean;
		/** How many users starred this character. */
		favorite_count: number;
		/** Signed URL of the character photo (close-up and full body), valid for one hour. */
		image_url: string | null;
		/** Signed URL of the close-up portrait, valid for one hour. */
		face_url: string | null;
	}[];
};

export interface CreatePersonaFromPresetParams {
	/** Character id, from `GET /personas/presets` */
	presetId: string;
	/** Name to save the persona with. */
	name?: string;
}
export type CreatePersonaFromPresetResult = {
	id: string;
	/** Empty until the persona is saved. */
	name: string;
	status: "draft" | "ready";
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Whether the persona was made from reference photos, which set the face, skin, eyes and hair. */
	uses_face_photos: boolean;
	/** Ready-made character the persona started from. It stays that character, so regenerating ignores `chips` but takes a `note`. */
	preset_id: string | null;
	image_status: "generating" | "ready" | "failed";
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Signed URL of the persona photo (close-up and full body side by side). Valid for one hour. */
	image_url: string | null;
	/** Only while `image_status` is `generating`. */
	eta: {
		/** ISO 8601 timestamp of when this generation started. */
		started_at: string;
		/** Typical duration of a generation like this one, `null` until there is history to estimate from. */
		expected_seconds: number | null;
	} | null;
	/** Every photo the persona has had, newest first, up to 30. Each generation or edit that finishes adds one and makes it current. */
	versions: {
		/** Pass it to `POST /personas/{id}/versions/{versionId}/restore` to go back to this photo. */
		id: string;
		/** `true` for the photo the persona uses now. */
		current: boolean;
		/** Signed URL of this version's photo, valid for one hour. */
		image_url: string | null;
		/** Signed URL of this version's close-up portrait, valid for one hour. */
		face_url: string | null;
		feedback: "up" | "down" | null;
		/** Set with a `down` vote; one of the photo feedback reasons. */
		feedback_reason: string | null;
		created_at: string;
	}[];
};

export interface FavoritePersonaPresetParams {
	presetId: string;
	favorite: boolean;
}
export type FavoritePersonaPresetResult = void;

export interface ListPersonasParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only drafts or only saved personas. */
	status?: "draft" | "ready";
	/** Text to find in the name. */
	search?: string;
}
export type ListPersonasResult = {
	personas: {
		id: string;
		name: string;
		status: "draft" | "ready";
		image_status: "generating" | "ready" | "failed";
		/** `true` while at least one of the persona's videos is `processing`. */
		video_generating: boolean;
		/** Close-up portrait URL, valid for one hour, once the first photo is ready. */
		face_url: string | null;
		created_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface CreatePersonaParams {
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Ids from `POST /personas/faces`, uploaded in the last 24 hours. */
	face_ids?: string[];
}
export type CreatePersonaResult = {
	id: string;
	/** Empty until the persona is saved. */
	name: string;
	status: "draft" | "ready";
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Whether the persona was made from reference photos, which set the face, skin, eyes and hair. */
	uses_face_photos: boolean;
	/** Ready-made character the persona started from. It stays that character, so regenerating ignores `chips` but takes a `note`. */
	preset_id: string | null;
	image_status: "generating" | "ready" | "failed";
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Signed URL of the persona photo (close-up and full body side by side). Valid for one hour. */
	image_url: string | null;
	/** Only while `image_status` is `generating`. */
	eta: {
		/** ISO 8601 timestamp of when this generation started. */
		started_at: string;
		/** Typical duration of a generation like this one, `null` until there is history to estimate from. */
		expected_seconds: number | null;
	} | null;
	/** Every photo the persona has had, newest first, up to 30. Each generation or edit that finishes adds one and makes it current. */
	versions: {
		/** Pass it to `POST /personas/{id}/versions/{versionId}/restore` to go back to this photo. */
		id: string;
		/** `true` for the photo the persona uses now. */
		current: boolean;
		/** Signed URL of this version's photo, valid for one hour. */
		image_url: string | null;
		/** Signed URL of this version's close-up portrait, valid for one hour. */
		face_url: string | null;
		feedback: "up" | "down" | null;
		/** Set with a `down` vote; one of the photo feedback reasons. */
		feedback_reason: string | null;
		created_at: string;
	}[];
};

export interface UploadPersonaFaceParams {
	/** The image file. */
	photo: Blob;
	/** Confirms the photo shows the user themself, and that they are 18 or older. */
	own_face_adult: "true";
}
export type UploadPersonaFaceResult = {
	/** Face photo id, for `face_ids`. */
	id: string;
};

export interface QuotePersonaSwapParams {
	/** The `media_id` from `POST /personas/sources/upload`, or any video already in the library. */
	media_id: string;
	/** Video quality. `economy` is the cheapest, upscaled to 1080p. `high` keeps the face closest to the persona's photos and takes longer videos, so prefer it for personas made from face photos. */
	quality?: "economy" | "standard" | "high";
	/** What of the person is replaced. `head` keeps the body and outfit, `person` replaces all of it, and `none` only applies the `style`, which it requires. */
	replace?: "head" | "person" | "none";
	/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
	style?:
		| "cel"
		| "felt"
		| "yarn"
		| "sketch"
		| "toy"
		| "grotesque"
		| "painterly"
		| "graphic"
		| "gouache"
		| "sculptural"
		| "lowpoly"
		| "toon"
		| "cinematic"
		| "flat"
		| "neon"
		| "editorial"
		| "comic"
		| "pixel"
		| "plush"
		| "embroidery"
		| "mosaic"
		| "stainedglass"
		| "chalk"
		| "silent"
		| "thermal"
		| "hologram";
}
export type QuotePersonaSwapResult = {
	media_id: string;
	/** Video quality. `economy` is the cheapest, upscaled to 1080p. `high` keeps the face closest to the persona's photos and takes longer videos, so prefer it for personas made from face photos. */
	quality: "economy" | "standard" | "high";
	/** What of the person is replaced. `head` keeps the body and outfit, `person` replaces all of it, and `none` only applies the `style`, which it requires. */
	replace: "head" | "person" | "none";
	/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
	style:
		| "cel"
		| "felt"
		| "yarn"
		| "sketch"
		| "toy"
		| "grotesque"
		| "painterly"
		| "graphic"
		| "gouache"
		| "sculptural"
		| "lowpoly"
		| "toon"
		| "cinematic"
		| "flat"
		| "neon"
		| "editorial"
		| "comic"
		| "pixel"
		| "plush"
		| "embroidery"
		| "mosaic"
		| "stainedglass"
		| "chalk"
		| "silent"
		| "thermal"
		| "hologram"
		| null;
	/** Measured duration of the video. */
	seconds: number;
	/** Price of the persona video, in credits. */
	credits: number;
};

export interface CreatePersonaSourceUploadParams {
	/** Original file name; its extension must be `.mp4` or `.mov`. */
	file_name: string;
	/** Size of the file in bytes. */
	file_size: number;
	/** MIME type, `video/mp4` or `video/quicktime`. Must match the bytes you PUT. */
	content_type?: string;
}
export type CreatePersonaSourceUploadResult = {
	/** Pass it to the complete call, then to `GET /personas/swap/quote` and `POST /personas/{id}/videos`. */
	media_id: string;
	/** Presigned PUT URL. Upload the raw bytes here. */
	upload_url: string;
	/** Seconds until `upload_url` expires. */
	expires_in: number;
};

export interface CompletePersonaSourceUploadParams {
	/** The `media_id` from `POST /personas/sources/upload`. */
	media_id: string;
	/** Original file name, used as the library title. */
	file_name: string;
}
export type CompletePersonaSourceUploadResult = {
	media_id: string;
};

export interface GetPersonaParams {
	id: string;
}
export type GetPersonaResult = {
	id: string;
	/** Empty until the persona is saved. */
	name: string;
	status: "draft" | "ready";
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Whether the persona was made from reference photos, which set the face, skin, eyes and hair. */
	uses_face_photos: boolean;
	/** Ready-made character the persona started from. It stays that character, so regenerating ignores `chips` but takes a `note`. */
	preset_id: string | null;
	image_status: "generating" | "ready" | "failed";
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Signed URL of the persona photo (close-up and full body side by side). Valid for one hour. */
	image_url: string | null;
	/** Only while `image_status` is `generating`. */
	eta: {
		/** ISO 8601 timestamp of when this generation started. */
		started_at: string;
		/** Typical duration of a generation like this one, `null` until there is history to estimate from. */
		expected_seconds: number | null;
	} | null;
	/** Every photo the persona has had, newest first, up to 30. Each generation or edit that finishes adds one and makes it current. */
	versions: {
		/** Pass it to `POST /personas/{id}/versions/{versionId}/restore` to go back to this photo. */
		id: string;
		/** `true` for the photo the persona uses now. */
		current: boolean;
		/** Signed URL of this version's photo, valid for one hour. */
		image_url: string | null;
		/** Signed URL of this version's close-up portrait, valid for one hour. */
		face_url: string | null;
		feedback: "up" | "down" | null;
		/** Set with a `down` vote; one of the photo feedback reasons. */
		feedback_reason: string | null;
		created_at: string;
	}[];
};

export interface DeletePersonaParams {
	id: string;
}
export type DeletePersonaResult = void;

export interface RegeneratePersonaParams {
	id: string;
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips?: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** One-line change applied over the current photo. */
	note?: string;
}
export type RegeneratePersonaResult = {
	id: string;
	/** Empty until the persona is saved. */
	name: string;
	status: "draft" | "ready";
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Whether the persona was made from reference photos, which set the face, skin, eyes and hair. */
	uses_face_photos: boolean;
	/** Ready-made character the persona started from. It stays that character, so regenerating ignores `chips` but takes a `note`. */
	preset_id: string | null;
	image_status: "generating" | "ready" | "failed";
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Signed URL of the persona photo (close-up and full body side by side). Valid for one hour. */
	image_url: string | null;
	/** Only while `image_status` is `generating`. */
	eta: {
		/** ISO 8601 timestamp of when this generation started. */
		started_at: string;
		/** Typical duration of a generation like this one, `null` until there is history to estimate from. */
		expected_seconds: number | null;
	} | null;
	/** Every photo the persona has had, newest first, up to 30. Each generation or edit that finishes adds one and makes it current. */
	versions: {
		/** Pass it to `POST /personas/{id}/versions/{versionId}/restore` to go back to this photo. */
		id: string;
		/** `true` for the photo the persona uses now. */
		current: boolean;
		/** Signed URL of this version's photo, valid for one hour. */
		image_url: string | null;
		/** Signed URL of this version's close-up portrait, valid for one hour. */
		face_url: string | null;
		feedback: "up" | "down" | null;
		/** Set with a `down` vote; one of the photo feedback reasons. */
		feedback_reason: string | null;
		created_at: string;
	}[];
};

export interface RestorePersonaVersionParams {
	id: string;
	versionId: string;
}
export type RestorePersonaVersionResult = {
	id: string;
	/** Empty until the persona is saved. */
	name: string;
	status: "draft" | "ready";
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Whether the persona was made from reference photos, which set the face, skin, eyes and hair. */
	uses_face_photos: boolean;
	/** Ready-made character the persona started from. It stays that character, so regenerating ignores `chips` but takes a `note`. */
	preset_id: string | null;
	image_status: "generating" | "ready" | "failed";
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Signed URL of the persona photo (close-up and full body side by side). Valid for one hour. */
	image_url: string | null;
	/** Only while `image_status` is `generating`. */
	eta: {
		/** ISO 8601 timestamp of when this generation started. */
		started_at: string;
		/** Typical duration of a generation like this one, `null` until there is history to estimate from. */
		expected_seconds: number | null;
	} | null;
	/** Every photo the persona has had, newest first, up to 30. Each generation or edit that finishes adds one and makes it current. */
	versions: {
		/** Pass it to `POST /personas/{id}/versions/{versionId}/restore` to go back to this photo. */
		id: string;
		/** `true` for the photo the persona uses now. */
		current: boolean;
		/** Signed URL of this version's photo, valid for one hour. */
		image_url: string | null;
		/** Signed URL of this version's close-up portrait, valid for one hour. */
		face_url: string | null;
		feedback: "up" | "down" | null;
		/** Set with a `down` vote; one of the photo feedback reasons. */
		feedback_reason: string | null;
		created_at: string;
	}[];
};

export interface RatePersonaVersionParams {
	id: string;
	versionId: string;
	vote: "up" | "down" | null;
	/** Why the photo was disliked. `wrong_traits` means not what was asked, `not_like_me` that it does not look like the reference photos. */
	reason?: "not_realistic" | "wrong_traits" | "not_like_me" | "defects" | "other";
}
export type RatePersonaVersionResult = void;

export interface RatePersonaVideoParams {
	id: string;
	videoId: string;
	vote: "up" | "down" | null;
	/** Why the video was disliked. `different_person` means it does not look like the persona, `speech_wrong` that a word, name or number was said wrong. */
	reason?: "different_person" | "scene_changed" | "defects" | "bad_motion" | "product_wrong" | "speech_wrong" | "other";
}
export type RatePersonaVideoResult = void;

export interface SavePersonaParams {
	id: string;
	name: string;
}
export type SavePersonaResult = {
	id: string;
	/** Empty until the persona is saved. */
	name: string;
	status: "draft" | "ready";
	/** One option per trait group. `GET /personas/catalog` lists every option and the defaults. */
	chips: {
		vibe: "natural" | "bold" | "eccentric";
		gender: "female" | "male" | "androgynous";
		age: "18_24" | "25_34" | "35_44" | "45_59" | "60_plus";
		origin: "latin" | "african" | "european" | "east_asian" | "south_asian" | "middle_eastern" | "indigenous" | "mixed";
		skin: "very_light" | "light" | "medium" | "olive" | "brown" | "dark";
		eyes: "brown" | "hazel" | "green" | "blue" | "gray" | "amber" | "ice_blue";
		hair_style:
			| "buzz"
			| "short"
			| "long_straight"
			| "long_wavy"
			| "curly"
			| "coily"
			| "braids"
			| "bald"
			| "bob"
			| "pixie"
			| "bowl"
			| "mullet"
			| "mohawk"
			| "afro"
			| "dreadlocks"
			| "pompadour"
			| "slicked_back"
			| "high_bun"
			| "pigtails"
			| "beehive"
			| "perm"
			| "shag";
		hair_color: "black" | "brown" | "blonde" | "red" | "gray" | "dyed" | "platinum" | "white" | "pink" | "blue" | "green" | "purple" | "two_tone" | "highlights";
		facial_hair: "photo" | "none" | "stubble" | "full_beard" | "long_beard" | "goatee" | "moustache" | "handlebar" | "pencil";
		face:
			| "none"
			| "dimples"
			| "high_cheekbones"
			| "full_lips"
			| "thick_brows"
			| "unibrow"
			| "gap_teeth"
			| "strong_jaw"
			| "hooked_nose"
			| "button_nose"
			| "jug_ears"
			| "eye_bags"
			| "cleft_chin";
		body: "photo" | "slim" | "average" | "athletic" | "curvy" | "plus_size" | "muscular" | "lanky";
		outfit:
			| "photo"
			| "basic"
			| "streetwear"
			| "sporty"
			| "y2k"
			| "goth"
			| "punk"
			| "suit"
			| "retro_70s"
			| "aerobics_80s"
			| "grunge"
			| "preppy"
			| "boho"
			| "workwear"
			| "cowboy"
			| "skater"
			| "minimalist"
			| "glam"
			| "techwear"
			| "beach";
		accessory:
			| "photo"
			| "none"
			| "sunglasses"
			| "cap"
			| "beanie"
			| "bucket_hat"
			| "cowboy_hat"
			| "bandana"
			| "headband"
			| "headphones"
			| "gold_chain"
			| "pearl_necklace"
			| "hoop_earrings"
			| "scarf"
			| "crossbody_bag";
		mark:
			| "none"
			| "glasses"
			| "freckles"
			| "beauty_mark"
			| "nose_piercing"
			| "hand_tattoo"
			| "hair_streak"
			| "septum_ring"
			| "face_tattoo"
			| "brow_scar"
			| "brow_slits"
			| "gold_grill"
			| "braces"
			| "vitiligo"
			| "ear_piercings"
			| "face_gems"
			| "bleached_brows";
	};
	/** Whether the persona was made from reference photos, which set the face, skin, eyes and hair. */
	uses_face_photos: boolean;
	/** Ready-made character the persona started from. It stays that character, so regenerating ignores `chips` but takes a `note`. */
	preset_id: string | null;
	image_status: "generating" | "ready" | "failed";
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Signed URL of the persona photo (close-up and full body side by side). Valid for one hour. */
	image_url: string | null;
	/** Only while `image_status` is `generating`. */
	eta: {
		/** ISO 8601 timestamp of when this generation started. */
		started_at: string;
		/** Typical duration of a generation like this one, `null` until there is history to estimate from. */
		expected_seconds: number | null;
	} | null;
	/** Every photo the persona has had, newest first, up to 30. Each generation or edit that finishes adds one and makes it current. */
	versions: {
		/** Pass it to `POST /personas/{id}/versions/{versionId}/restore` to go back to this photo. */
		id: string;
		/** `true` for the photo the persona uses now. */
		current: boolean;
		/** Signed URL of this version's photo, valid for one hour. */
		image_url: string | null;
		/** Signed URL of this version's close-up portrait, valid for one hour. */
		face_url: string | null;
		feedback: "up" | "down" | null;
		/** Set with a `down` vote; one of the photo feedback reasons. */
		feedback_reason: string | null;
		created_at: string;
	}[];
};

export interface DeletePersonasParams {
	/** Personas to delete, up to 100. Repeated IDs count once. */
	persona_ids: string[];
}
export type DeletePersonasResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "PERSONA_NOT_FOUND";
	}[];
};

export interface CreatePersonaVideoParams {
	id: string;
	/** The kind of video to make; only `swap` is made here. */
	type: "swap";
	/** Library video whose person is replaced. */
	media_id: string;
	/** The price returned by `GET /personas/swap/quote` for this `media_id` and `quality`. */
	credits: number;
	/** Video quality. `economy` is the cheapest, upscaled to 1080p. `high` keeps the face closest to the persona's photos and takes longer videos, so prefer it for personas made from face photos. */
	quality?: "economy" | "standard" | "high";
	/** What of the person is replaced. `head` keeps the body and outfit, `person` replaces all of it, and `none` only applies the `style`, which it requires. */
	replace?: "head" | "person" | "none";
	/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
	style?:
		| "cel"
		| "felt"
		| "yarn"
		| "sketch"
		| "toy"
		| "grotesque"
		| "painterly"
		| "graphic"
		| "gouache"
		| "sculptural"
		| "lowpoly"
		| "toon"
		| "cinematic"
		| "flat"
		| "neon"
		| "editorial"
		| "comic"
		| "pixel"
		| "plush"
		| "embroidery"
		| "mosaic"
		| "stainedglass"
		| "chalk"
		| "silent"
		| "thermal"
		| "hologram";
	/** A persona version id from `versions`. Defaults to the current version. */
	version_id?: string;
	/** Who becomes the persona: a person seen in the video, or whoever is filming. Defaults to the main person. Not available on `high` sources past `video_mid_max_seconds`. */
	target?:
		| {
				/** The moment of the source, in seconds, where the person is chosen. */
				seconds: number;
				/** Horizontal center of the person at that moment, 0 at the left edge and 1 at the right. */
				x: number;
				/** Vertical center of the person at that moment, 0 at the top and 1 at the bottom. */
				y: number;
				/** The box around the whole person at that moment. Sharper than `x` and `y` alone when people stand close together. */
				box?: {
					/** Left edge of the person, 0 to 1 across the picture. */
					x: number;
					/** Top edge of the person, 0 to 1 down the picture. */
					y: number;
					/** Width of the person, as a share of the picture's width. */
					width: number;
					/** Height of the person, as a share of the picture's height. */
					height: number;
				};
		  }
		| {
				/** A moment where the person filming shows their face. Found automatically when left out. */
				seconds?: number;
				/** Replaces whoever holds the camera in a first-person video: hands, arms and their face when the camera turns to them. */
				camera: true;
		  };
}
export type CreatePersonaVideoResult = {
	/** Persona video id. */
	id: string;
	status: "processing";
	/** Credits debited now. Refunded automatically if the video fails. */
	credits_charged: number;
};

export interface ListPersonaVideosParams {
	id: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only the videos made from this persona version. */
	version_id?: string;
	/** Only videos in this state. */
	status?: "processing" | "ready" | "failed";
}
export type ListPersonaVideosResult = {
	videos: {
		id: string;
		/** Kind of video. `swap` puts the persona in place of a library video's person, `product` is a product ad made on the web app. */
		type: "swap" | "product" | "motion" | "control";
		/** Video quality. `economy` is the cheapest, upscaled to 1080p. `high` keeps the face closest to the persona's photos and takes longer videos, so prefer it for personas made from face photos. */
		quality: "economy" | "standard" | "high";
		/** What of the person is replaced. `head` keeps the body and outfit, `person` replaces all of it, and `none` only applies the `style`, which it requires. */
		replace: "head" | "person" | "none";
		/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
		style:
			| "cel"
			| "felt"
			| "yarn"
			| "sketch"
			| "toy"
			| "grotesque"
			| "painterly"
			| "graphic"
			| "gouache"
			| "sculptural"
			| "lowpoly"
			| "toon"
			| "cinematic"
			| "flat"
			| "neon"
			| "editorial"
			| "comic"
			| "pixel"
			| "plush"
			| "embroidery"
			| "mosaic"
			| "stainedglass"
			| "chalk"
			| "silent"
			| "thermal"
			| "hologram"
			| null;
		status: "processing" | "ready" | "failed";
		/** The persona version (from the persona's `versions`) whose photo the video was made from. */
		version_id: string | null;
		/** Measured duration of the source video, which is what was priced. */
		duration_seconds: number;
		/** Credits debited for this video. Refunded automatically when it fails. */
		credits_charged: number;
		/** Edit of the result, for `POST /renders` and `POST /posts`, once `POST /generations/{id}/edit` made it. */
		edit_id: string | null;
		/** MP4 URL, valid for six hours, once `ready`. After it is handed out, the credits can no longer be asked back. */
		download_url: string | null;
		/** Signed URL of the cover image, valid for six hours. */
		thumbnail_url: string | null;
		/** Expected seconds from `created_at` until ready, while `processing`. */
		expected_seconds: number | null;
		/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
		error_code:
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
			| "TARGET_NOT_A_PERSON"
			| null;
		feedback: "up" | "down" | null;
		/** Set with a `down` vote; one of the video feedback reasons. */
		feedback_reason: string | null;
		created_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetPersonaVideoParams {
	id: string;
	videoId: string;
}
export type GetPersonaVideoResult = {
	id: string;
	/** Kind of video. `swap` puts the persona in place of a library video's person, `product` is a product ad made on the web app. */
	type: "swap" | "product" | "motion" | "control";
	/** Video quality. `economy` is the cheapest, upscaled to 1080p. `high` keeps the face closest to the persona's photos and takes longer videos, so prefer it for personas made from face photos. */
	quality: "economy" | "standard" | "high";
	/** What of the person is replaced. `head` keeps the body and outfit, `person` replaces all of it, and `none` only applies the `style`, which it requires. */
	replace: "head" | "person" | "none";
	/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
	style:
		| "cel"
		| "felt"
		| "yarn"
		| "sketch"
		| "toy"
		| "grotesque"
		| "painterly"
		| "graphic"
		| "gouache"
		| "sculptural"
		| "lowpoly"
		| "toon"
		| "cinematic"
		| "flat"
		| "neon"
		| "editorial"
		| "comic"
		| "pixel"
		| "plush"
		| "embroidery"
		| "mosaic"
		| "stainedglass"
		| "chalk"
		| "silent"
		| "thermal"
		| "hologram"
		| null;
	status: "processing" | "ready" | "failed";
	/** The persona version (from the persona's `versions`) whose photo the video was made from. */
	version_id: string | null;
	/** Measured duration of the source video, which is what was priced. */
	duration_seconds: number;
	/** Credits debited for this video. Refunded automatically when it fails. */
	credits_charged: number;
	/** Edit of the result, for `POST /renders` and `POST /posts`, once `POST /generations/{id}/edit` made it. */
	edit_id: string | null;
	/** MP4 URL, valid for six hours, once `ready`. After it is handed out, the credits can no longer be asked back. */
	download_url: string | null;
	/** Signed URL of the cover image, valid for six hours. */
	thumbnail_url: string | null;
	/** Expected seconds from `created_at` until ready, while `processing`. */
	expected_seconds: number | null;
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	feedback: "up" | "down" | null;
	/** Set with a `down` vote; one of the video feedback reasons. */
	feedback_reason: string | null;
	created_at: string;
};

export interface DeletePersonaVideoParams {
	id: string;
	videoId: string;
}
export type DeletePersonaVideoResult = void;

export interface DeletePersonaVideosParams {
	id: string;
	/** Videos to delete, up to 100. Repeated IDs count once. */
	video_ids: string[];
}
export type DeletePersonaVideosResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "VIDEO_NOT_FOUND";
	}[];
};

export interface ReadPersonaShotProductParams {
	id: string;
	/** Link to the product page. */
	url: string;
}
export type ReadPersonaShotProductResult = {
	product: {
		name: string;
		description: string;
		price: string;
		brand: string | null;
	};
	photo_ids: string[];
	partial: boolean;
};

export interface UploadPersonaShotPhotoParams {
	id: string;
	/** The image file. */
	photo: Blob;
	/** Confirms the user may use the product and this photo. */
	rights_confirmed: "true";
}
export type UploadPersonaShotPhotoResult = {
	/** Product photo id, for `product.photo_ids`. */
	id: string;
};

export interface CreatePersonaShotParams {
	id: string;
	/** Ready scene to place the persona in, such as `mirror` (mirror selfie) or `closeup` (selfie with the product near the face). Picked at random when neither this nor `scene` is sent. */
	template?: "mirror" | "kitchen" | "bathroom" | "sofa" | "cafe" | "gym" | "street" | "closeup" | "story" | "bedroom";
	/** Where the persona is and what they do, in any language. Replaces `template`. A scene that needs both hands on the product answers `SCENE_ACTION_UNSUPPORTED` before any charge. */
	scene?: string;
	aspect_ratio: "9:16" | "4:5" | "1:1" | "16:9";
	/** The price from `GET /personas/catalog`. */
	credits: number;
	/** A persona version id from `versions`. Defaults to the current version. */
	version_id?: string;
	/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
	style?:
		| "cel"
		| "felt"
		| "yarn"
		| "sketch"
		| "toy"
		| "grotesque"
		| "painterly"
		| "graphic"
		| "gouache"
		| "sculptural"
		| "lowpoly"
		| "toon"
		| "cinematic"
		| "flat"
		| "neon"
		| "editorial"
		| "comic"
		| "pixel"
		| "plush"
		| "embroidery"
		| "mosaic"
		| "stainedglass"
		| "chalk"
		| "silent"
		| "thermal"
		| "hologram";
	product?: {
		name: string;
		description?: string;
		price?: string;
		/** What the persona does with the product: `show` holds it up to the camera (default), `use` uses it with one hand. Only with a written `scene`. */
		action?: "show" | "use";
		/** Ids from `POST /personas/{id}/shots/product` or `POST /personas/{id}/shots/photos`. */
		photo_ids: string[];
	};
}
export type CreatePersonaShotResult = {
	/** Persona photo id. */
	id: string;
	status: "processing";
	credits_charged: number;
};

export interface ListPersonaShotsParams {
	id: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only photos in this state. */
	status?: "processing" | "ready" | "failed";
}
export type ListPersonaShotsResult = {
	shots: {
		id: string;
		status: "processing" | "ready" | "failed";
		/** The persona version whose photo the shot was drawn from. */
		version_id: string | null;
		/** The scene the user wrote; empty when a `template` was used. */
		scene: string;
		template: "mirror" | "kitchen" | "bathroom" | "sofa" | "cafe" | "gym" | "street" | "closeup" | "story" | "bedroom" | null;
		product: {
			name: string;
			description: string;
			price: string;
			action: "show" | "use";
			photo_ids: string[];
		} | null;
		/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
		style:
			| "cel"
			| "felt"
			| "yarn"
			| "sketch"
			| "toy"
			| "grotesque"
			| "painterly"
			| "graphic"
			| "gouache"
			| "sculptural"
			| "lowpoly"
			| "toon"
			| "cinematic"
			| "flat"
			| "neon"
			| "editorial"
			| "comic"
			| "pixel"
			| "plush"
			| "embroidery"
			| "mosaic"
			| "stainedglass"
			| "chalk"
			| "silent"
			| "thermal"
			| "hologram"
			| null;
		aspect_ratio: "9:16" | "4:5" | "1:1" | "16:9";
		/** Credits debited for this photo. Refunded automatically when it fails. */
		credits_charged: number;
		/** Signed URL of the JPEG, valid for one hour. Set once `ready`. */
		image_url: string | null;
		/** Typical seconds from `created_at` until a photo is ready. Only while `processing`. */
		expected_seconds: number | null;
		/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
		error_code:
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
			| "TARGET_NOT_A_PERSON"
			| null;
		feedback: "up" | "down" | null;
		created_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetPersonaShotParams {
	id: string;
	shotId: string;
}
export type GetPersonaShotResult = {
	id: string;
	status: "processing" | "ready" | "failed";
	/** The persona version whose photo the shot was drawn from. */
	version_id: string | null;
	/** The scene the user wrote; empty when a `template` was used. */
	scene: string;
	template: "mirror" | "kitchen" | "bathroom" | "sofa" | "cafe" | "gym" | "street" | "closeup" | "story" | "bedroom" | null;
	product: {
		name: string;
		description: string;
		price: string;
		action: "show" | "use";
		photo_ids: string[];
	} | null;
	/** Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`. */
	style:
		| "cel"
		| "felt"
		| "yarn"
		| "sketch"
		| "toy"
		| "grotesque"
		| "painterly"
		| "graphic"
		| "gouache"
		| "sculptural"
		| "lowpoly"
		| "toon"
		| "cinematic"
		| "flat"
		| "neon"
		| "editorial"
		| "comic"
		| "pixel"
		| "plush"
		| "embroidery"
		| "mosaic"
		| "stainedglass"
		| "chalk"
		| "silent"
		| "thermal"
		| "hologram"
		| null;
	aspect_ratio: "9:16" | "4:5" | "1:1" | "16:9";
	/** Credits debited for this photo. Refunded automatically when it fails. */
	credits_charged: number;
	/** Signed URL of the JPEG, valid for one hour. Set once `ready`. */
	image_url: string | null;
	/** Typical seconds from `created_at` until a photo is ready. Only while `processing`. */
	expected_seconds: number | null;
	/** Why the last generation failed, refunded automatically. - `COPYRIGHT_BLOCKED`, `REAL_FACES_BLOCKED`, `SAFETY_BLOCKED`, `MEDIA_REJECTED`: refused by content rules. Change the traits, photos or video. - `INPUT_UNSUPPORTED`: the length, the text or a file is outside what the model takes. Change it. - `MEDIA_FAILED`, `MEDIA_UNAVAILABLE`, `TIMEOUT`: the generation broke. Retry. - `OUTPUT_CHECK_FAILED`: the persona landed on the wrong person. Try another video or pick a `target`. - `TARGET_NOT_A_PERSON`: nobody was at the `target` spot. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	feedback: "up" | "down" | null;
	created_at: string;
};

export interface ListModelsParams {
	kind?: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story" | "text" | "embedding";
	endpoint?: "generations" | "chat_completions" | "embeddings";
	/** Part of the ID or the name. */
	q?: string;
	/** A model's `id`. */
	id?: string;
}
export type ListModelsResult = {
	models: {
		/** Model ID, to send as `model`. */
		id: string;
		name: string;
		/** Who makes the model, such as `google` or `kling`. */
		maker: string;
		/** What the model makes. `avatar` is a talking person from a photo and a sound, `tool` edits an image and `videoedit` edits a video. */
		kind: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story" | "text" | "embedding";
		/** Endpoint that runs the model. */
		endpoint: "generations" | "chat_completions" | "embeddings";
		/** Whether it is one of the models `GET /models/featured` lists. */
		featured: boolean;
		pricing: {
			/** What `credits` is per, such as an image, a second of video or a million tokens. */
			unit: "image" | "second" | "minute" | "1k_characters" | "run" | "megapixel" | "1m_input_tokens" | "1m_output_tokens" | "1m_tokens";
			/** Price per unit, unrounded. A generation's total is rounded up once. */
			credits: number;
			/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
			mode: "text" | "image" | "frames" | "references" | "edit" | "control" | null;
			resolution: string | null;
			/** Price per second without sound, where sound can be left out. */
			silent_credits: number | null;
			/** Price in dollars at the cheapest credit pack. */
			usd: number | null;
			/** Price in reais at the cheapest credit pack. */
			brl: number | null;
		}[];
		/** Whether the price also depends on the request, such as its length. Get the total from `POST /generations/quote`. */
		priced_by_request: boolean;
		/** The model's extra fields, sent in `options` of `POST /generations`, such as `negative_prompt` or `lyrics`. The common fields like `prompt` and `seconds` are not listed. */
		parameters: {
			properties: Record<
				string,
				{
					type?: string;
					enum?: (string | number | boolean)[];
					default?: string | number | boolean;
					minimum?: number;
					maximum?: number;
					maxItems?: number;
					/** Type of each item of an array. */
					items?: string;
				}
			>;
			required: string[];
		} | null;
		/** Request fields a text model takes beyond `messages`, such as `tools` or `temperature`. Fields not listed are still sent. */
		supported_parameters: string[];
		/** Tokens a text model reads at once. */
		context_length: number | null;
		max_output_tokens: number | null;
		input_modalities: string[];
		modes: ("text" | "image" | "frames" | "references" | "edit" | "control")[];
		resolutions: string[];
		/** Lengths a video model accepts, in seconds. */
		seconds: number[];
		mode_seconds: {
			/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
			mode: "text" | "image" | "frames" | "references" | "edit" | "control";
			seconds: number[];
		}[];
		/** Shapes the model draws. Empty means any. */
		aspect_ratios: ("21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16")[];
		/** Whether videos have sound. With `optional`, `audio: false` leaves it out, usually for less. */
		audio: "always" | "optional" | null;
		max_images: number;
		max_audios: number;
		max_video_seconds: number | null;
		refuses: ("real_faces" | "minors" | "public_figures")[];
		voices: {
			/** Voice ID, to send as `voice`. */
			id: string;
			name: string;
			/** How the voice sounds, such as `bright` or `easy-going`. */
			style: string | null;
			gender: "female" | "male" | null;
			/** Age of the voice, when its maker states it. */
			age: "young" | "mature" | null;
			/** Language the voice was made for, or `multilingual`. Every voice reads any language, with that accent. */
			language: string | null;
			/** Sample of the voice reading a line in Brazilian Portuguese, valid for 6 hours. */
			preview_url: string | null;
			/** Square picture for the voice, valid for 6 hours. */
			portrait_url: string | null;
		}[];
		/** Rating per mode from public blind votes, where 100 matches the best model offered here and 50 loses to it three times in four. */
		scores: {
			/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
			mode: "text" | "image" | "frames" | "references" | "edit" | "control";
			points: number;
		}[];
		/** Usual seconds from request to `ready`, over the last two weeks. */
		typical_seconds: number | null;
		/** Share of recent generations that succeeded, from 0 to 1. */
		success_rate: number | null;
	}[];
	/** Recommended image, video and voice model for each `preset`. */
	presets: {
		video: {
			id: "fast" | "balanced" | "best";
			model: string;
			resolution: string;
		}[];
		image: {
			id: "fast" | "balanced" | "best";
			model: string;
			resolution: string;
		}[];
		speech: {
			id: "fast" | "balanced" | "best";
			model: string;
			resolution: string;
		}[];
	};
	/** Longest `prompt`, in characters. Some models read less: they answer `PROMPT_TOO_LONG` with their own limit in `allowed`. */
	prompt_max: number;
	/** Generations a workspace can run at once. */
	max_running: number;
	/** Price of `POST /generations/improve`. */
	improve_credits: number;
	object: "list";
	/** The chat and embedding models in the OpenAI list format, for OpenAI-compatible clients. */
	data: {
		id: string;
		object: "model";
		owned_by: string;
	}[];
};

export interface ListFeaturedModelsParams {
	kind?: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story" | "text" | "embedding";
	endpoint?: "generations" | "chat_completions" | "embeddings";
	/** Part of the ID or the name. */
	q?: string;
	/** A model's `id`. */
	id?: string;
}
export type ListFeaturedModelsResult = {
	models: {
		/** Model ID, to send as `model`. */
		id: string;
		name: string;
		/** Who makes the model, such as `google` or `kling`. */
		maker: string;
		/** What the model makes. `avatar` is a talking person from a photo and a sound, `tool` edits an image and `videoedit` edits a video. */
		kind: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story" | "text" | "embedding";
		/** Endpoint that runs the model. */
		endpoint: "generations" | "chat_completions" | "embeddings";
		/** Whether it is one of the models `GET /models/featured` lists. */
		featured: boolean;
		pricing: {
			/** What `credits` is per, such as an image, a second of video or a million tokens. */
			unit: "image" | "second" | "minute" | "1k_characters" | "run" | "megapixel" | "1m_input_tokens" | "1m_output_tokens" | "1m_tokens";
			/** Price per unit, unrounded. A generation's total is rounded up once. */
			credits: number;
			/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
			mode: "text" | "image" | "frames" | "references" | "edit" | "control" | null;
			resolution: string | null;
			/** Price per second without sound, where sound can be left out. */
			silent_credits: number | null;
			/** Price in dollars at the cheapest credit pack. */
			usd: number | null;
			/** Price in reais at the cheapest credit pack. */
			brl: number | null;
		}[];
		/** Whether the price also depends on the request, such as its length. Get the total from `POST /generations/quote`. */
		priced_by_request: boolean;
		/** The model's extra fields, sent in `options` of `POST /generations`, such as `negative_prompt` or `lyrics`. The common fields like `prompt` and `seconds` are not listed. */
		parameters: {
			properties: Record<
				string,
				{
					type?: string;
					enum?: (string | number | boolean)[];
					default?: string | number | boolean;
					minimum?: number;
					maximum?: number;
					maxItems?: number;
					/** Type of each item of an array. */
					items?: string;
				}
			>;
			required: string[];
		} | null;
		/** Request fields a text model takes beyond `messages`, such as `tools` or `temperature`. Fields not listed are still sent. */
		supported_parameters: string[];
		/** Tokens a text model reads at once. */
		context_length: number | null;
		max_output_tokens: number | null;
		input_modalities: string[];
		modes: ("text" | "image" | "frames" | "references" | "edit" | "control")[];
		resolutions: string[];
		/** Lengths a video model accepts, in seconds. */
		seconds: number[];
		mode_seconds: {
			/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
			mode: "text" | "image" | "frames" | "references" | "edit" | "control";
			seconds: number[];
		}[];
		/** Shapes the model draws. Empty means any. */
		aspect_ratios: ("21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16")[];
		/** Whether videos have sound. With `optional`, `audio: false` leaves it out, usually for less. */
		audio: "always" | "optional" | null;
		max_images: number;
		max_audios: number;
		max_video_seconds: number | null;
		refuses: ("real_faces" | "minors" | "public_figures")[];
		voices: {
			/** Voice ID, to send as `voice`. */
			id: string;
			name: string;
			/** How the voice sounds, such as `bright` or `easy-going`. */
			style: string | null;
			gender: "female" | "male" | null;
			/** Age of the voice, when its maker states it. */
			age: "young" | "mature" | null;
			/** Language the voice was made for, or `multilingual`. Every voice reads any language, with that accent. */
			language: string | null;
			/** Sample of the voice reading a line in Brazilian Portuguese, valid for 6 hours. */
			preview_url: string | null;
			/** Square picture for the voice, valid for 6 hours. */
			portrait_url: string | null;
		}[];
		/** Rating per mode from public blind votes, where 100 matches the best model offered here and 50 loses to it three times in four. */
		scores: {
			/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
			mode: "text" | "image" | "frames" | "references" | "edit" | "control";
			points: number;
		}[];
		/** Usual seconds from request to `ready`, over the last two weeks. */
		typical_seconds: number | null;
		/** Share of recent generations that succeeded, from 0 to 1. */
		success_rate: number | null;
	}[];
	/** Recommended image, video and voice model for each `preset`. */
	presets: {
		video: {
			id: "fast" | "balanced" | "best";
			model: string;
			resolution: string;
		}[];
		image: {
			id: "fast" | "balanced" | "best";
			model: string;
			resolution: string;
		}[];
		speech: {
			id: "fast" | "balanced" | "best";
			model: string;
			resolution: string;
		}[];
	};
	/** Longest `prompt`, in characters. Some models read less: they answer `PROMPT_TOO_LONG` with their own limit in `allowed`. */
	prompt_max: number;
	/** Generations a workspace can run at once. */
	max_running: number;
	/** Price of `POST /generations/improve`. */
	improve_credits: number;
	object: "list";
	/** The chat and embedding models in the OpenAI list format, for OpenAI-compatible clients. */
	data: {
		id: string;
		object: "model";
		owned_by: string;
	}[];
};

export type GetGenerationWebhookSecretResult = {
	/** Webhook secret, starting with `whsec_`. */
	secret: string;
};

export interface UploadGenerationImageParams {
	/** Image file. */
	image: Blob;
}
export type UploadGenerationImageResult = {
	/** Image ID, for `image_ids`. */
	id: string;
};

export interface DeleteGenerationImageParams {
	id: string;
	/** Delete it even when an edit uses it: the file is taken out of those edits. A file a scheduled post still uses is never deleted. */
	force?: boolean;
}
export type DeleteGenerationImageResult = {
	/** Storage freed, in bytes. */
	freed_bytes: number;
};

export interface ListGenerationMediaParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	/** Only this kind of file. */
	kind?: "image" | "video" | "audio";
	/** Text to find in the file name. */
	search?: string;
	/** Sort order. Defaults to `recent`. */
	sort?: "recent" | "oldest" | "largest" | "smallest" | "name";
}
export type ListGenerationMediaResult = {
	media: {
		id: string;
		kind: "image" | "video" | "audio";
		/** File name. */
		name: string;
		/** Size, in bytes. */
		size: number;
		/** Length of a video or sound. */
		seconds: number | null;
		width: number | null;
		height: number | null;
		created_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface UploadGenerationMediaParams {
	/** File to upload, as `multipart/form-data`. */
	file?: Blob;
	/** Public link to an image or sound, sent as JSON. */
	url?: string;
}
export type UploadGenerationMediaResult = {
	/** Library ID, for `image_ids`, `audio_ids` or `video_id`. */
	id: string;
	kind: "image" | "video" | "audio";
	/** Length of a video or sound, `null` for an image. */
	seconds: number | null;
};

export interface DeleteGenerationMediaFilesParams {
	/** Files to delete, up to 100. Repeated IDs count once. */
	media_ids: string[];
	/** Delete it even when an edit uses it: the file is taken out of those edits. A file a scheduled post still uses is never deleted. */
	force?: boolean;
}
export type DeleteGenerationMediaFilesResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "MEDIA_NOT_FOUND" | "MEDIA_FORBIDDEN" | "MEDIA_IN_USE" | "EDIT_HAS_SCHEDULED_POSTS";
	}[];
	/** Storage freed, in bytes. */
	freed_bytes: number;
};

export interface DeleteGenerationMediaParams {
	id: string;
	/** Delete it even when an edit uses it: the file is taken out of those edits. A file a scheduled post still uses is never deleted. */
	force?: boolean;
}
export type DeleteGenerationMediaResult = {
	/** Storage freed, in bytes. */
	freed_bytes: number;
};

export interface QuoteGenerationParams {
	/** What to make, when `model` is `auto` or left out. */
	kind?: "image" | "video" | "speech";
	/** Model `id` from `GET /models`, or `auto` (default) to let CutPro pick the best image or video model for the request and `preset`. The quote returns the model it picked. */
	model?: string;
	/** How `auto` trades quality for price. `best` picks the top rated model at its sharpest resolution, `balanced` (default) the cheapest within 10 points of it, `fast` the quickest within 25. With a model ID it only picks the resolution. */
	preset?: "fast" | "balanced" | "best";
	/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). Left out, it follows the inputs: a `video_id` means `control` or `edit`, one image on a video means `image`, two `frames`, more `references`, and none `text`. */
	mode?: "text" | "image" | "frames" | "references" | "edit" | "control";
	/** One of the model's `resolutions`. Defaults to 720p, or the sharpest with `preset: best`. */
	resolution?: string;
	/** What to make, in any language, or the text a voice reads. Required except by tools that only edit a file. */
	prompt?: string;
	/** The model's own fields from its `parameters` in `GET /models`, such as `lyrics` or `polycount`. `reference_audio` takes a library sound ID. A name no model takes answers `OPTION_UNKNOWN`. */
	options?: Record<string, string | number | boolean | string[]>;
	/** Length of a video in seconds. Defaults to the one written in `prompt`, or 5. The model's nearest length is used. */
	seconds?: number;
	/** Shape of the result. Defaults to the one written in `prompt`, or `9:16`. The model's nearest shape is used. */
	aspect_ratio?: "21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16";
	/** Set `false` to drop the sound, usually for less, on models with `audio: optional`. */
	audio?: boolean;
	/** Voice to read in, from the model's `voices`. Required for a voice. */
	voice?: string;
	/** Images to use: one for `image` and `control`, a first and last for `frames`, up to the model's `max_images` for `references` and `edit`. */
	image_ids?: string[];
	/** Public image URLs, used after `image_ids` and saved to the library. */
	image_urls?: string[];
	/** Sounds a `references` video borrows a voice or a beat from, up to the model's `max_audios`. */
	audio_ids?: string[];
	/** Public sound URLs, used like `audio_ids`. */
	audio_urls?: string[];
	/** Video an `edit` redraws or a `control` takes the motion of, up to the model's `max_video_seconds`. The result is as long as it, and priced by its seconds. */
	video_id?: string;
	/** On `control`, whether the subject faces as in the `image` (default) or the `video`. */
	orientation?: "image" | "video";
	/** Seed for a repeatable result. Random when left out. */
	seed?: number;
}
export type QuoteGenerationResult = {
	/** Total price, to send as `credits` in `POST /generations`. */
	credits: number;
	model: string;
	kind: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story";
	/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
	mode: "text" | "image" | "frames" | "references" | "edit" | "control" | null;
	resolution: string | null;
	/** Billed length of a video, the source's for `edit` and `control`. */
	seconds: number | null;
	/** Shape of the result, the source's for `edit` and `control`. */
	aspect_ratio: "21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16" | null;
	/** Whether the video will have sound. A video drawn over another keeps the source's. */
	audio: boolean | null;
	/** Fields that will not go as sent, such as `seconds` moved to the model's nearest length or an `options` key this model does not take. */
	warnings: string[];
};

export interface CreateGenerationParams {
	/** Seconds to hold the answer while it is `processing`. */
	wait?: number;
	/** Any unique string, such as a UUID. The same key within 24 hours returns the first result instead of charging again. */
	idempotency_key?: string;
	/** What to make, when `model` is `auto` or left out. */
	kind?: "image" | "video" | "speech";
	/** Model `id` from `GET /models`, or `auto` (default) to let CutPro pick the best image or video model for the request and `preset`. The quote returns the model it picked. */
	model?: string;
	/** How `auto` trades quality for price. `best` picks the top rated model at its sharpest resolution, `balanced` (default) the cheapest within 10 points of it, `fast` the quickest within 25. With a model ID it only picks the resolution. */
	preset?: "fast" | "balanced" | "best";
	/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). Left out, it follows the inputs: a `video_id` means `control` or `edit`, one image on a video means `image`, two `frames`, more `references`, and none `text`. */
	mode?: "text" | "image" | "frames" | "references" | "edit" | "control";
	/** One of the model's `resolutions`. Defaults to 720p, or the sharpest with `preset: best`. */
	resolution?: string;
	/** What to make, in any language, or the text a voice reads. Required except by tools that only edit a file. */
	prompt?: string;
	/** The model's own fields from its `parameters` in `GET /models`, such as `lyrics` or `polycount`. `reference_audio` takes a library sound ID. A name no model takes answers `OPTION_UNKNOWN`. */
	options?: Record<string, string | number | boolean | string[]>;
	/** Length of a video in seconds. Defaults to the one written in `prompt`, or 5. The model's nearest length is used. */
	seconds?: number;
	/** Shape of the result. Defaults to the one written in `prompt`, or `9:16`. The model's nearest shape is used. */
	aspect_ratio?: "21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16";
	/** Set `false` to drop the sound, usually for less, on models with `audio: optional`. */
	audio?: boolean;
	/** Voice to read in, from the model's `voices`. Required for a voice. */
	voice?: string;
	/** Images to use: one for `image` and `control`, a first and last for `frames`, up to the model's `max_images` for `references` and `edit`. */
	image_ids?: string[];
	/** Public image URLs, used after `image_ids` and saved to the library. */
	image_urls?: string[];
	/** Sounds a `references` video borrows a voice or a beat from, up to the model's `max_audios`. */
	audio_ids?: string[];
	/** Public sound URLs, used like `audio_ids`. */
	audio_urls?: string[];
	/** Video an `edit` redraws or a `control` takes the motion of, up to the model's `max_video_seconds`. The result is as long as it, and priced by its seconds. */
	video_id?: string;
	/** On `control`, whether the subject faces as in the `image` (default) or the `video`. */
	orientation?: "image" | "video";
	/** Seed for a repeatable result. Random when left out. */
	seed?: number;
	/** Total price the user agreed to, from `POST /generations/quote`. */
	credits: number;
	/** Public `https` URL that receives `{ type, created_at, data }` once the generation is `ready` or `failed`, signed in the `CutPro-Signature` header. `type` is `generation.ready` or `generation.failed`, and `data` is the generation. Answer `2xx` within 10 seconds, or it is retried after 1 and 10 minutes with the same `CutPro-Event-Id`. */
	webhook_url?: string;
}
export type CreateGenerationResult = {
	id: string;
	kind: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story";
	/** `processing` until it ends `ready` or `failed`. A failed one is refunded. */
	status: "processing" | "ready" | "failed";
	model: string;
	model_name: string;
	/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
	mode: "text" | "image" | "frames" | "references" | "edit" | "control" | null;
	resolution: string | null;
	seconds: number | null;
	/** `null` for a voice. */
	aspect_ratio: "21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16" | null;
	/** The voice a `speech` generation was read in. */
	voice: string | null;
	/** What was asked, or the text a voice read. */
	prompt: string | null;
	/** Whether a video has sound, `null` for an image or a voice. */
	audio: boolean | null;
	/** Display name of `voice`. */
	voice_name: string | null;
	image_ids: string[];
	/** The sounds a `references` video borrowed a voice or a beat from. */
	audio_ids: string[];
	/** The video an `edit` redrew or a `control` took the motion of. */
	video_id: string | null;
	/** Seed used, to send again for the closest result. */
	seed: number | null;
	credits_charged: number;
	/** Why it failed. A content refusal or `INPUT_UNSUPPORTED` (length, resolution, text or references outside what the model takes) fails again until the request changes; the others can be retried. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Edit of a ready video, once `POST /generations/{id}/edit` made it. Pass it to `POST /posts`. */
	edit_id: string | null;
	/** First file of the result, once `ready`. `outputs` lists every file. */
	output: {
		/** Library ID of an image, for `image_ids` of another generation. */
		image_id: string | null;
		/** Library ID of a video, for `video_id` of another generation. */
		video_id: string | null;
		/** Library ID of a voice, for `audio_ids` of another generation. */
		audio_id: string | null;
		/** Preview URL, valid for 6 hours. An MP3 for a voice. */
		url: string;
		thumbnail_url: string | null;
	} | null;
	/** Every file the model made, once `ready`, such as a 3D model with its textures. */
	outputs: {
		/** Kind of file. `file` is anything else, such as a 3D model or an archive. */
		kind: "image" | "video" | "audio" | "file";
		/** File URL, valid for 6 hours. */
		url: string;
		/** MIME type, such as `model/gltf-binary`, when known. */
		media_type: string | null;
		bytes: number;
		/** Library ID of an image, video or sound, to use in another generation. */
		media_id: string | null;
		file_name: string | null;
	}[];
	/** Text the model wrote, such as lyrics. */
	text: string | null;
	/** The model's own fields as the request ran, for a model that runs from its `parameters`. */
	options: Record<string, string | number | boolean | string[]> | null;
	/** Seconds this model usually takes, while `processing`. */
	expected_seconds: number | null;
	feedback: "up" | "down" | null;
	/** Reason given with a `down` vote. */
	feedback_reason: string | null;
	/** State of a refund request, `requested` until the team decides. */
	refund_status: "requested" | "approved" | "denied" | null;
	/** Whether the file was downloaded, after which its credits can no longer be asked back. */
	downloaded: boolean;
	/** Whether the result was deleted from the library. */
	removed: boolean;
	created_at: string;
};

export interface ListGenerationsParams {
	kind?: "image" | "video" | "speech";
	status?: "processing" | "ready" | "failed";
	model?: string;
	/** Text to find in the prompt. */
	search?: string;
	/** Only what was created at or after this time. */
	created_after?: string;
	/** Only what was created before this time. */
	created_before?: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
}
export type ListGenerationsResult = {
	generations: {
		id: string;
		kind: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story";
		/** `processing` until it ends `ready` or `failed`. A failed one is refunded. */
		status: "processing" | "ready" | "failed";
		model: string;
		model_name: string;
		/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
		mode: "text" | "image" | "frames" | "references" | "edit" | "control" | null;
		resolution: string | null;
		seconds: number | null;
		/** `null` for a voice. */
		aspect_ratio: "21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16" | null;
		/** The voice a `speech` generation was read in. */
		voice: string | null;
		/** What was asked, or the text a voice read. */
		prompt: string | null;
		/** Whether a video has sound, `null` for an image or a voice. */
		audio: boolean | null;
		/** Display name of `voice`. */
		voice_name: string | null;
		image_ids: string[];
		/** The sounds a `references` video borrowed a voice or a beat from. */
		audio_ids: string[];
		/** The video an `edit` redrew or a `control` took the motion of. */
		video_id: string | null;
		/** Seed used, to send again for the closest result. */
		seed: number | null;
		credits_charged: number;
		/** Why it failed. A content refusal or `INPUT_UNSUPPORTED` (length, resolution, text or references outside what the model takes) fails again until the request changes; the others can be retried. */
		error_code:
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
			| "TARGET_NOT_A_PERSON"
			| null;
		/** Edit of a ready video, once `POST /generations/{id}/edit` made it. Pass it to `POST /posts`. */
		edit_id: string | null;
		/** First file of the result, once `ready`. `outputs` lists every file. */
		output: {
			/** Library ID of an image, for `image_ids` of another generation. */
			image_id: string | null;
			/** Library ID of a video, for `video_id` of another generation. */
			video_id: string | null;
			/** Library ID of a voice, for `audio_ids` of another generation. */
			audio_id: string | null;
			/** Preview URL, valid for 6 hours. An MP3 for a voice. */
			url: string;
			thumbnail_url: string | null;
		} | null;
		/** Every file the model made, once `ready`, such as a 3D model with its textures. */
		outputs: {
			/** Kind of file. `file` is anything else, such as a 3D model or an archive. */
			kind: "image" | "video" | "audio" | "file";
			/** File URL, valid for 6 hours. */
			url: string;
			/** MIME type, such as `model/gltf-binary`, when known. */
			media_type: string | null;
			bytes: number;
			/** Library ID of an image, video or sound, to use in another generation. */
			media_id: string | null;
			file_name: string | null;
		}[];
		/** Text the model wrote, such as lyrics. */
		text: string | null;
		/** The model's own fields as the request ran, for a model that runs from its `parameters`. */
		options: Record<string, string | number | boolean | string[]> | null;
		/** Seconds this model usually takes, while `processing`. */
		expected_seconds: number | null;
		feedback: "up" | "down" | null;
		/** Reason given with a `down` vote. */
		feedback_reason: string | null;
		/** State of a refund request, `requested` until the team decides. */
		refund_status: "requested" | "approved" | "denied" | null;
		/** Whether the file was downloaded, after which its credits can no longer be asked back. */
		downloaded: boolean;
		/** Whether the result was deleted from the library. */
		removed: boolean;
		created_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface GetGenerationParams {
	id: string;
	/** Seconds to hold the answer while it is `processing`. */
	wait?: number;
}
export type GetGenerationResult = {
	id: string;
	kind: "image" | "video" | "speech" | "music" | "audio" | "avatar" | "model3d" | "tool" | "videoedit" | "story";
	/** `processing` until it ends `ready` or `failed`. A failed one is refunded. */
	status: "processing" | "ready" | "failed";
	model: string;
	model_name: string;
	/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
	mode: "text" | "image" | "frames" | "references" | "edit" | "control" | null;
	resolution: string | null;
	seconds: number | null;
	/** `null` for a voice. */
	aspect_ratio: "21:9" | "16:9" | "3:2" | "4:3" | "5:4" | "1:1" | "4:5" | "3:4" | "2:3" | "9:16" | null;
	/** The voice a `speech` generation was read in. */
	voice: string | null;
	/** What was asked, or the text a voice read. */
	prompt: string | null;
	/** Whether a video has sound, `null` for an image or a voice. */
	audio: boolean | null;
	/** Display name of `voice`. */
	voice_name: string | null;
	image_ids: string[];
	/** The sounds a `references` video borrowed a voice or a beat from. */
	audio_ids: string[];
	/** The video an `edit` redrew or a `control` took the motion of. */
	video_id: string | null;
	/** Seed used, to send again for the closest result. */
	seed: number | null;
	credits_charged: number;
	/** Why it failed. A content refusal or `INPUT_UNSUPPORTED` (length, resolution, text or references outside what the model takes) fails again until the request changes; the others can be retried. */
	error_code:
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
		| "TARGET_NOT_A_PERSON"
		| null;
	/** Edit of a ready video, once `POST /generations/{id}/edit` made it. Pass it to `POST /posts`. */
	edit_id: string | null;
	/** First file of the result, once `ready`. `outputs` lists every file. */
	output: {
		/** Library ID of an image, for `image_ids` of another generation. */
		image_id: string | null;
		/** Library ID of a video, for `video_id` of another generation. */
		video_id: string | null;
		/** Library ID of a voice, for `audio_ids` of another generation. */
		audio_id: string | null;
		/** Preview URL, valid for 6 hours. An MP3 for a voice. */
		url: string;
		thumbnail_url: string | null;
	} | null;
	/** Every file the model made, once `ready`, such as a 3D model with its textures. */
	outputs: {
		/** Kind of file. `file` is anything else, such as a 3D model or an archive. */
		kind: "image" | "video" | "audio" | "file";
		/** File URL, valid for 6 hours. */
		url: string;
		/** MIME type, such as `model/gltf-binary`, when known. */
		media_type: string | null;
		bytes: number;
		/** Library ID of an image, video or sound, to use in another generation. */
		media_id: string | null;
		file_name: string | null;
	}[];
	/** Text the model wrote, such as lyrics. */
	text: string | null;
	/** The model's own fields as the request ran, for a model that runs from its `parameters`. */
	options: Record<string, string | number | boolean | string[]> | null;
	/** Seconds this model usually takes, while `processing`. */
	expected_seconds: number | null;
	feedback: "up" | "down" | null;
	/** Reason given with a `down` vote. */
	feedback_reason: string | null;
	/** State of a refund request, `requested` until the team decides. */
	refund_status: "requested" | "approved" | "denied" | null;
	/** Whether the file was downloaded, after which its credits can no longer be asked back. */
	downloaded: boolean;
	/** Whether the result was deleted from the library. */
	removed: boolean;
	created_at: string;
};

export interface DeleteGenerationParams {
	id: string;
}
export type DeleteGenerationResult = void;

export interface OpenGenerationEditParams {
	id: string;
}
export type OpenGenerationEditResult = {
	edit_id: string;
};

export interface ImproveGenerationPromptParams {
	/** Model `id` from `GET /models`. */
	model: string;
	/** How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). */
	mode: "text" | "image" | "frames" | "references" | "edit" | "control";
	prompt: string;
	/** Length of the video, so the prompt fits it. */
	seconds?: number;
}
export type ImproveGenerationPromptResult = {
	prompt: string;
	credits_charged: number;
};

export interface RateGenerationParams {
	id: string;
	vote: "up" | "down" | null;
	/** Why the result was not good. `speech_wrong` means a word, name or number was said wrong. */
	reason?: "prompt_ignored" | "defects" | "bad_motion" | "not_realistic" | "speech_wrong" | "other";
}
export type RateGenerationResult = {
	/** Scheduled posts the `down` cancelled. */
	cancelled_posts: number;
};

export interface RequestGenerationRefundParams {
	id: string;
	/** Why the result was not good. `speech_wrong` means a word, name or number was said wrong. */
	reason: "prompt_ignored" | "defects" | "bad_motion" | "not_realistic" | "speech_wrong" | "other";
	/** What was wrong, in a sentence or two. */
	note: string;
}
export type RequestGenerationRefundResult = {
	refund_status: "requested";
};

export interface DownloadGenerationParams {
	id: string;
}
export type DownloadGenerationResult = {
	url: string;
};

export interface DeleteGenerationsParams {
	/** Generations to delete, up to 100. Repeated IDs count once. */
	generation_ids: string[];
}
export type DeleteGenerationsResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "GENERATION_NOT_FOUND";
	}[];
};

export interface ListWebhooksParams {
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	status?: "active" | "paused" | "disabled";
	event?:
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
	/** Text to find in the address. */
	search?: string;
}
export type ListWebhooksResult = {
	webhooks: {
		id: string;
		url: string;
		events: (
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
			| "broadcast.clip_ready"
		)[];
		/** `paused` by you, or `disabled` by Cut.Pro after three days of failures. Neither receives events, and what happens meanwhile is not sent later. */
		status: "active" | "paused" | "disabled";
		/** First failure since the last delivery that worked. */
		failing_since: string | null;
		created_at: string;
		updated_at: string;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface CreateWebhookParams {
	/** Public `https` address that receives a `POST` per event. */
	url: string;
	/** Events to receive, each one once. */
	events: (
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
		| "broadcast.clip_ready"
	)[];
}
export type CreateWebhookResult = {
	id: string;
	url: string;
	events: (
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
		| "broadcast.clip_ready"
	)[];
	/** `paused` by you, or `disabled` by Cut.Pro after three days of failures. Neither receives events, and what happens meanwhile is not sent later. */
	status: "active" | "paused" | "disabled";
	/** First failure since the last delivery that worked. */
	failing_since: string | null;
	created_at: string;
	updated_at: string;
	/** Signs every delivery. Shown only here: keep it on your server. */
	secret: string;
};

export interface BulkDeleteWebhooksParams {
	/** Webhooks to delete, up to 50. Repeated IDs count once. */
	webhook_ids: string[];
}
export type BulkDeleteWebhooksResult = {
	deleted_ids: string[];
	/** What was not deleted, each with the same `code` the single delete answers. */
	failed: {
		id: string;
		code: "WEBHOOK_NOT_FOUND";
	}[];
};

export interface GetWebhookParams {
	id: string;
}
export type GetWebhookResult = {
	id: string;
	url: string;
	events: (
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
		| "broadcast.clip_ready"
	)[];
	/** `paused` by you, or `disabled` by Cut.Pro after three days of failures. Neither receives events, and what happens meanwhile is not sent later. */
	status: "active" | "paused" | "disabled";
	/** First failure since the last delivery that worked. */
	failing_since: string | null;
	created_at: string;
	updated_at: string;
};

export interface UpdateWebhookParams {
	id: string;
	/** Public `https` address that receives a `POST` per event. */
	url?: string;
	/** Events to receive, each one once. */
	events?: (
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
		| "broadcast.clip_ready"
	)[];
	/** `active` also turns a `disabled` webhook back on. */
	status?: "active" | "paused";
}
export type UpdateWebhookResult = {
	id: string;
	url: string;
	events: (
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
		| "broadcast.clip_ready"
	)[];
	/** `paused` by you, or `disabled` by Cut.Pro after three days of failures. Neither receives events, and what happens meanwhile is not sent later. */
	status: "active" | "paused" | "disabled";
	/** First failure since the last delivery that worked. */
	failing_since: string | null;
	created_at: string;
	updated_at: string;
};

export interface DeleteWebhookParams {
	id: string;
}
export type DeleteWebhookResult = {
	success: boolean;
};

export interface RotateWebhookSecretParams {
	id: string;
}
export type RotateWebhookSecretResult = {
	/** Signs every delivery from now on. Shown only here. */
	secret: string;
	/** Until then each delivery carries both signatures, so the old secret still verifies. */
	previous_secret_until: string;
};

export interface TestWebhookParams {
	id: string;
}
export type TestWebhookResult = {
	id: string;
	/** Sent as `CutPro-Event-Id`, the same on every repeat. */
	event_id: string;
	event:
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
		| "broadcast.clip_ready"
		| "webhook.test";
	/** `pending` until it lands or runs out of attempts. */
	status: "pending" | "delivered" | "failed";
	attempts: number;
	next_attempt_at: string | null;
	/** HTTP status your server answered on the last attempt. */
	response_status: number | null;
	/** Why the last attempt failed. `HTTP_ERROR` is any answer outside `2xx`, and `ADDRESS_INVALID` a host that does not exist or is not public. */
	error_code: "HTTP_ERROR" | "TIMEOUT" | "UNREACHABLE" | "ADDRESS_INVALID" | null;
	created_at: string;
	delivered_at: string | null;
};

export interface ListWebhookDeliveriesParams {
	id: string;
	/** Page number. Defaults to 1. */
	page?: number;
	/** Items per page. Defaults to 20. */
	limit?: number;
	status?: "pending" | "delivered" | "failed";
	event?:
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
		| "broadcast.clip_ready"
		| "webhook.test";
	/** Only what was created at or after this time. */
	created_after?: string;
	/** Only what was created before this time. */
	created_before?: string;
}
export type ListWebhookDeliveriesResult = {
	deliveries: {
		id: string;
		/** Sent as `CutPro-Event-Id`, the same on every repeat. */
		event_id: string;
		event:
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
			| "broadcast.clip_ready"
			| "webhook.test";
		/** `pending` until it lands or runs out of attempts. */
		status: "pending" | "delivered" | "failed";
		attempts: number;
		next_attempt_at: string | null;
		/** HTTP status your server answered on the last attempt. */
		response_status: number | null;
		/** Why the last attempt failed. `HTTP_ERROR` is any answer outside `2xx`, and `ADDRESS_INVALID` a host that does not exist or is not public. */
		error_code: "HTTP_ERROR" | "TIMEOUT" | "UNREACHABLE" | "ADDRESS_INVALID" | null;
		created_at: string;
		delivered_at: string | null;
	}[];
	pagination: {
		/** Current page, starting at 1. */
		current_page: number;
		/** Number of pages. */
		total_pages: number;
		/** Number of items across all pages. */
		total_count: number;
		has_next_page: boolean;
		has_previous_page: boolean;
		/** Items per page. */
		limit: number;
	};
};

export interface RedeliverWebhookDeliveriesParams {
	id: string;
	/** Deliveries to send again, up to 100. Repeated IDs count once. */
	delivery_ids: string[];
}
export type RedeliverWebhookDeliveriesResult = {
	queued_ids: string[];
	/** What was not queued, and why. */
	failed: {
		id: string;
		code: "DELIVERY_NOT_FOUND" | "DELIVERY_PENDING";
	}[];
};

export interface GetWebhookDeliveryParams {
	id: string;
	deliveryId: string;
}
export type GetWebhookDeliveryResult = {
	id: string;
	/** Sent as `CutPro-Event-Id`, the same on every repeat. */
	event_id: string;
	event:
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
		| "broadcast.clip_ready"
		| "webhook.test";
	/** `pending` until it lands or runs out of attempts. */
	status: "pending" | "delivered" | "failed";
	attempts: number;
	next_attempt_at: string | null;
	/** HTTP status your server answered on the last attempt. */
	response_status: number | null;
	/** Why the last attempt failed. `HTTP_ERROR` is any answer outside `2xx`, and `ADDRESS_INVALID` a host that does not exist or is not public. */
	error_code: "HTTP_ERROR" | "TIMEOUT" | "UNREACHABLE" | "ADDRESS_INVALID" | null;
	created_at: string;
	delivered_at: string | null;
	/** The exact text sent. */
	body: string;
};

export interface CreateChatCompletionParams {
	/** Model `id` from `GET /models` with `endpoint: chat_completions`. */
	model: string;
	/** Conversation turns as `{ role, content }`. On models that take images, `content` can mix text and `image_url` parts. */
	messages: Record<string, unknown>[];
	max_tokens?: number;
	temperature?: number;
	tools?: Record<string, unknown>[];
	tool_choice?: string | Record<string, unknown>;
	/** `{ type: "json_schema", json_schema }` for a structured answer, where the model supports it. */
	response_format?: Record<string, unknown>;
	/** Any other field goes as written. */
	[key: string]: unknown;
}
export type CreateChatCompletionResult = {
	id: string;
	object: "chat.completion";
	/** Unix time, in seconds. */
	created: number;
	model: string;
	choices: {
		index: number;
		message: {
			role: string;
			content?: string | null;
			/** The model's reasoning, on models that show it. */
			reasoning?: string;
			tool_calls?: {
				/** Position of the call in the answer, only in a stream. */
				index?: number;
				id?: string;
				type?: string;
				function: {
					name?: string;
					/** JSON text. In a stream, each event brings the next piece of it. */
					arguments?: string;
				};
			}[];
			refusal?: string | null;
		};
		/** `stop`, `length`, `tool_calls` or `content_filter`. */
		finish_reason: string | null;
	}[];
	usage?: {
		prompt_tokens: number;
		completion_tokens?: number;
		total_tokens: number;
		/** What the call cost, in credits. Left out of a streamed answer. */
		credits?: number;
	};
};
export type StreamChatCompletionEvent = {
	id: string;
	object: "chat.completion.chunk";
	/** Unix time, in seconds. */
	created: number;
	model: string;
	choices: {
		index: number;
		delta: {
			role?: string;
			content?: string | null;
			/** The model's reasoning, on models that show it. */
			reasoning?: string;
			tool_calls?: {
				/** Position of the call in the answer, only in a stream. */
				index?: number;
				id?: string;
				type?: string;
				function: {
					name?: string;
					/** JSON text. In a stream, each event brings the next piece of it. */
					arguments?: string;
				};
			}[];
			refusal?: string | null;
		};
		/** `stop`, `length`, `tool_calls` or `content_filter`. */
		finish_reason?: string | null;
	}[];
	usage?: {
		prompt_tokens: number;
		completion_tokens?: number;
		total_tokens: number;
		/** What the call cost, in credits. Left out of a streamed answer. */
		credits?: number;
	};
};

export interface CreateEmbeddingsParams {
	/** Model `id` from `GET /models` with `endpoint: embeddings`. */
	model: string;
	/** Text, or list of texts, to embed. */
	input: string | string[];
	dimensions?: number;
	encoding_format?: "float" | "base64";
	/** Any other field goes as written. */
	[key: string]: unknown;
}
export type CreateEmbeddingsResult = {
	id: string;
	object: "list";
	model: string;
	data: {
		object: "embedding";
		index: number;
		/** Numbers, or base64 text with `encoding_format: base64`. */
		embedding: number[] | string;
	}[];
	usage?: {
		prompt_tokens: number;
		completion_tokens?: number;
		total_tokens: number;
		/** What the call cost, in credits. Left out of a streamed answer. */
		credits?: number;
	};
};

/** Every route of the API, one method each, named after its operation in the reference: https://cut.pro/docs/reference */
export class Api {
	readonly #call: ApiCall;
	readonly #stream: ApiStream;
	constructor(call: ApiCall, stream: ApiStream) {
		this.#call = call;
		this.#stream = stream;
	}

	/** Get the workspace. Returns the workspace this request acts on, with its plan, balance and members. A key bound to several workspaces acts on the one in the `X-Workspace-Id` header. */
	getWorkspace(options?: RequestOptions): Promise<GetWorkspaceResult> {
		return this.#call("GET", "/workspace", {}, options);
	}

	/** List workspaces. Lists every workspace this key can act on. Pick one per request with the `X-Workspace-Id` header. */
	listWorkspaces(params: ListWorkspacesParams = {}, options?: RequestOptions): Promise<ListWorkspacesResult> {
		return this.#call("GET", "/workspaces", params, options);
	}

	/** Create a workspace. Creates a workspace this key can use right away through `X-Workspace-Id`. It starts on the free plan with no credits, since credits are not shared between workspaces: fund it with `POST /api/v1/balance/transfers`. */
	createWorkspace(params: CreateWorkspaceParams, options?: RequestOptions): Promise<CreateWorkspaceResult> {
		return this.#call("POST", "/workspaces", params, options);
	}

	/** Rename a workspace. Renames a workspace this key can act on. Only its owner can rename it. */
	renameWorkspace(params: RenameWorkspaceParams, options?: RequestOptions): Promise<RenameWorkspaceResult> {
		return this.#call("PATCH", "/workspaces/{id}", params, options);
	}

	/** Delete a workspace. Deletes a workspace this key can act on. Only its owner can delete it, and never the personal one. Its remaining credits go back to the owner's personal workspace, its social accounts are disconnected, its scheduled posts are cancelled and its monitors stop. Cancel its subscription first, or it answers `409 WORKSPACE_HAS_SUBSCRIPTION`. */
	deleteWorkspace(params: DeleteWorkspaceParams, options?: RequestOptions): Promise<DeleteWorkspaceResult> {
		return this.#call("DELETE", "/workspaces/{id}", params, options);
	}

	/** Delete workspaces. Deletes many workspaces at once, under the rules of `DELETE /workspaces/{id}`. The credits of each go back to its owner's personal workspace. */
	deleteWorkspaces(params: DeleteWorkspacesParams, options?: RequestOptions): Promise<DeleteWorkspacesResult> {
		return this.#call("POST", "/workspaces/bulk-delete", params, options);
	}

	/** Get balance. Returns the workspace's credit balance. While `unlimited` is `true`, jobs run without consuming it. */
	getBalance(options?: RequestOptions): Promise<GetBalanceResult> {
		return this.#call("GET", "/balance", {}, options);
	}

	/** List transactions. Lists every credit charge, refund and top-up of the workspace, newest first. */
	getBalanceHistory(params: GetBalanceHistoryParams = {}, options?: RequestOptions): Promise<GetBalanceHistoryResult> {
		return this.#call("GET", "/balance/history", params, options);
	}

	/** List offers. Lists the plans and credit packs this workspace can buy, each with a checkout link where the user pays. Nothing is charged by this call. Use it after `INSUFFICIENT_CREDITS`: the smallest pack that covers the missing credits fits a one-off job, a plan fits monthly use. `SOLD_ON_SITE` means this key's app does not sell credits, so send the user to cut.pro. */
	listCreditOffers(params: ListCreditOffersParams = {}, options?: RequestOptions): Promise<ListCreditOffersResult> {
		return this.#call("GET", "/balance/offers", params, options);
	}

	/** Transfer credits. Moves credits from this workspace to another workspace this key can act on, both owned by the key's user. Use it to sell credits to your own clients: buy packs in one workspace, charge your client your way, then move the credits to the client's workspace. Only credits bought in packs, or received by transfer, can move; plan and bonus credits stay in the workspace that got them. `INSUFFICIENT_TRANSFERABLE_CREDITS` returns how many can move now. If a pack is refunded after its credits moved, the refund takes them back from the owner's other workspaces. */
	transferCredits(params: TransferCreditsParams, options?: RequestOptions): Promise<TransferCreditsResult> {
		return this.#call("POST", "/balance/transfers", params, options);
	}

	/** Get auto top-up. Returns this workspace's auto top-up: when the balance drops below `threshold_credits`, the saved card is charged for `credits`. `auto_topup` is null until it is set up. Only the workspace owner can read it. */
	getAutoTopup(options?: RequestOptions): Promise<GetAutoTopupResult> {
		return this.#call("GET", "/balance/auto-topup", {}, options);
	}

	/** Set up auto top-up. Saves this workspace's auto top-up. Enabling it without a saved card returns `card_required` with `card_url`, a page where the owner adds a card once; the top-up turns on when the card is saved. The same card pays `POST /api/v1/balance/purchases`. Only the workspace owner can change it. */
	saveAutoTopup(params: SaveAutoTopupParams, options?: RequestOptions): Promise<SaveAutoTopupResult> {
		return this.#call("PUT", "/balance/auto-topup", params, options);
	}

	/** Buy credits. Charges the workspace's saved card (the auto top-up card, see `PUT /api/v1/balance/auto-topup`) and adds the credits to this workspace, at the same price as the packs in `GET /api/v1/balance/offers`. Bought credits can be moved to other workspaces with `POST /api/v1/balance/transfers`. `completed` means the credits are in the balance; `processing` means the card is still confirming, so poll `GET /api/v1/balance/purchases/{id}`. Purchases on one workspace are at least a minute apart (`PURCHASE_TOO_SOON`), so a retry after a timeout never pays twice: check `GET /api/v1/balance/history` with `reference_type=credit_bundle` before buying again. */
	purchaseCredits(params: PurchaseCreditsParams, options?: RequestOptions): Promise<PurchaseCreditsResult> {
		return this.#call("POST", "/balance/purchases", params, options);
	}

	/** Get a purchase. Returns a credit purchase of this workspace, made through the API or on cut.pro. The ID is also the `reference_id` of its `credit_bundle` entry in `GET /api/v1/balance/history`. A refund takes the credits back and shows here as `refunded` or `partially_refunded`. */
	getPurchase(params: GetPurchaseParams, options?: RequestOptions): Promise<GetPurchaseResult> {
		return this.#call("GET", "/balance/purchases/{id}", params, options);
	}

	/** Start an upload. Returns a `video_id` and the URLs to upload a local file to, then call `POST /videos/upload/complete`. Accepts `.mp4`, `.mov`, `.m4v`, `.webm`, `.mkv`, `.mxf`, `.avi`, `.ts`, `.mts`, `.m2ts` up to your plan's size limit. With `mode: single`, PUT the bytes to `upload_url`. With `mode: multipart`, PUT each chunk to its entry in `part_urls` and send the `ETag` headers to `POST /videos/upload/multipart/complete`. */
	createVideoUpload(params: CreateVideoUploadParams, options?: RequestOptions): Promise<CreateVideoUploadResult> {
		return this.#call("POST", "/videos/upload", params, options);
	}

	/** Complete a multipart upload. Joins the uploaded parts into one file. Call it only after a `multipart` upload, then call `POST /videos/upload/complete`. */
	completeVideoMultipartUpload(params: CompleteVideoMultipartUploadParams, options?: RequestOptions): Promise<CompleteVideoMultipartUploadResult> {
		return this.#call("POST", "/videos/upload/multipart/complete", params, options);
	}

	/** Abort a multipart upload. Discards the parts already uploaded. Call it when you give up on an upload, or the parts keep using your storage. */
	abortVideoMultipartUpload(params: AbortVideoMultipartUploadParams, options?: RequestOptions): Promise<AbortVideoMultipartUploadResult> {
		return this.#call("POST", "/videos/upload/multipart/abort", params, options);
	}

	/** Complete an upload. Registers an uploaded file and returns the video with its clipping price, like `POST /videos/info`. Call it after the PUT returns `200`. With `destination: editor` it returns only an `edit_id` to pass to `POST /posts`, and nothing is charged. */
	completeVideoUpload(params: CompleteVideoUploadParams, options?: RequestOptions): Promise<CompleteVideoUploadResult> {
		return this.#call("POST", "/videos/upload/complete", params, options);
	}

	/** List videos. Lists the videos in the workspace, with their clip counts and latest submission. */
	listVideos(params: ListVideosParams = {}, options?: RequestOptions): Promise<ListVideosResult> {
		return this.#call("GET", "/videos", params, options);
	}

	/** Analyze a video. Registers a public video link and returns its details and clipping price, for free. Limited to 10 calls per minute. */
	analyzeVideo(params: AnalyzeVideoParams, options?: RequestOptions): Promise<AnalyzeVideoResult> {
		return this.#call("POST", "/videos/info", params, options);
	}

	/** Delete videos. Deletes many videos with their submissions and clips at once, and the files of `destination: editor` uploads. Running submissions are cancelled and refunded, and one with a scheduled post comes back in `failed`. */
	deleteVideos(params: DeleteVideosParams, options?: RequestOptions): Promise<DeleteVideosResult> {
		return this.#call("POST", "/videos/bulk-delete", params, options);
	}

	/** Delete a video. Deletes a video with its submissions and clips. Running submissions are cancelled and refunded. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while a clip has a scheduled post. With the `video_id` of a `destination: editor` upload it deletes that file and frees its storage, answering `200` with `freed_bytes`. Its posted edit keeps the post but can no longer be rendered, and a post still to be published blocks it with the same `409`. */
	deleteVideo(params: DeleteVideoParams, options?: RequestOptions): Promise<DeleteVideoResult> {
		return this.#call("DELETE", "/videos/{videoId}", params, options);
	}

	/** Get a video. Returns a video of the workspace. */
	getVideo(params: GetVideoParams, options?: RequestOptions): Promise<GetVideoResult> {
		return this.#call("GET", "/videos/{videoId}", params, options);
	}

	/** Download a video transcript. Returns the full transcript of the video as SRT or plain text, timed against the whole video. It exists once a submission of the video was transcribed. */
	downloadVideoSubtitles(params: DownloadVideoSubtitlesParams, options?: RequestOptions): Promise<DownloadVideoSubtitlesResult> {
		return this.#call("GET", "/videos/{videoId}/subtitles", params, options);
	}

	/** Request higher quality. Fetches the source again above 1080p, for plans that render in 4K. Poll `GET /videos/{videoId}/quality` until `ready`. Renders above 1080p asked in the meantime wait as `waiting_quality` and start on their own. On `502` or `503`, try again in a few minutes. */
	requestVideoQuality(params: RequestVideoQualityParams, options?: RequestOptions): Promise<RequestVideoQualityResult> {
		return this.#call("POST", "/videos/{videoId}/quality", params, options);
	}

	/** Get quality status. Returns where the fetch above 1080p stands. All flags are `false` when it was never asked, or the source has nothing above 1080p. */
	getVideoQuality(params: GetVideoQualityParams, options?: RequestOptions): Promise<GetVideoQualityResult> {
		return this.#call("GET", "/videos/{videoId}/quality", params, options);
	}

	/** Create a submission. Starts clipping a video and charges its credits right away. Poll the returned submission until `status` is `completed`, then list its clips. */
	createSubmission(params: CreateSubmissionParams, options?: RequestOptions): Promise<CreateSubmissionResult> {
		return this.#call("POST", "/videos/{videoId}/submissions", params, options);
	}

	/** List submissions. Lists the clipping runs of a video, newest first. */
	listSubmissions(params: ListSubmissionsParams, options?: RequestOptions): Promise<ListSubmissionsResult> {
		return this.#call("GET", "/videos/{videoId}/submissions", params, options);
	}

	/** Get a submission. Returns the status of a submission. Poll it every 5 to 10 seconds until `status` is `completed` or `failed`. When `waiting_reason` is set, the source is not published yet (a premiere or a live still on air) and the run resumes on its own. Deleting the submission in that state refunds its credits. */
	getSubmission(params: GetSubmissionParams, options?: RequestOptions): Promise<GetSubmissionResult> {
		return this.#call("GET", "/videos/{videoId}/submissions/{submissionId}", params, options);
	}

	/** Delete a submission. Deletes a submission and its clips. A submission still running is cancelled and refunded. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while a clip has a scheduled post. */
	deleteSubmission(params: DeleteSubmissionParams, options?: RequestOptions): Promise<DeleteSubmissionResult> {
		return this.#call("DELETE", "/videos/{videoId}/submissions/{submissionId}", params, options);
	}

	/** Delete submissions. Deletes many submissions of a video and their clips at once. Running ones are cancelled and refunded, and one with a scheduled post comes back in `failed`. */
	deleteSubmissions(params: DeleteSubmissionsParams, options?: RequestOptions): Promise<DeleteSubmissionsResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/bulk-delete", params, options);
	}

	/** Retry a submission. Runs a `failed` submission again with the same settings and returns the new submission, charged like a new one. The failed one stays in the history. */
	retrySubmission(params: RetrySubmissionParams, options?: RequestOptions): Promise<RetrySubmissionResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/retry", params, options);
	}

	/** Apply a template to clips. Starts applying a template to all or some clips of a submission, and returns how many clips it covers. Each clip then has its own edit, ready to render. One batch runs at a time per account, so another answers `429`. */
	applyTemplate(params: ApplyTemplateParams, options?: RequestOptions): Promise<ApplyTemplateResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/apply_template", params, options);
	}

	/** Get clip template progress. Returns the progress of the latest `apply_template` batch on this submission. It answers `404 NO_ACTIVE_JOB` once the batch is 10 minutes past its last update, and the clips keep their templates. */
	getTemplateJob(params: GetTemplateJobParams, options?: RequestOptions): Promise<GetTemplateJobResult> {
		return this.#call("GET", "/videos/{videoId}/submissions/{submissionId}/apply_template", params, options);
	}

	/** List clips. Lists the clips of a completed submission, best rated first. Answers `410` once the submission expired: submit the video again for new clips. */
	listClips(params: ListClipsParams, options?: RequestOptions): Promise<ListClipsResult> {
		return this.#call("GET", "/videos/{videoId}/submissions/{submissionId}/clips", params, options);
	}

	/** Get a clip. Returns one clip of a completed submission. Answers `410` once the submission expired: submit the video again for new clips. */
	getClip(params: GetClipParams, options?: RequestOptions): Promise<GetClipResult> {
		return this.#call("GET", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}", params, options);
	}

	/** Delete a clip. Deletes a clip. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while it has a scheduled post. */
	deleteClip(params: DeleteClipParams, options?: RequestOptions): Promise<DeleteClipResult> {
		return this.#call("DELETE", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}", params, options);
	}

	/** Delete clips. Deletes many clips of a submission at once, such as from `GET .../clips/ids`. One with a scheduled post comes back in `failed`. */
	deleteClips(params: DeleteClipsParams, options?: RequestOptions): Promise<DeleteClipsResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/clips/bulk-delete", params, options);
	}

	/** Download captions. Returns the clip's captions as SRT or plain text, timed from `00:00` to match the rendered MP4. A clip with an edit uses the edit's captions, fixes and translation included. */
	downloadClipSubtitles(params: DownloadClipSubtitlesParams, options?: RequestOptions): Promise<DownloadClipSubtitlesResult> {
		return this.#call("GET", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/subtitles", params, options);
	}

	/** List clip IDs. Returns the IDs of every clip that matches the filters, unpaginated and in list order. Use it to pick clips for `apply_template`. */
	listClipIds(params: ListClipIdsParams, options?: RequestOptions): Promise<ListClipIdsResult> {
		return this.#call("GET", "/videos/{videoId}/submissions/{submissionId}/clips/ids", params, options);
	}

	/** Duplicate a clip. Copies a clip and its edit into the same submission, so you can make a second version without touching the first. */
	duplicateClip(params: DuplicateClipParams, options?: RequestOptions): Promise<DuplicateClipResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/duplicate", params, options);
	}

	/** Rate a clip. Votes a clip up or down, which teaches the AI what to pick for you. A `down` on a clip rated 5 or lower refunds up to 20% of the submission, within a monthly cap. */
	rateClip(params: RateClipParams, options?: RequestOptions): Promise<RateClipResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/feedback", params, options);
	}

	/** Suggest titles. Writes up to three hook titles from what is said in the clip, for free. Nothing changes until you save one with `PUT .../title`. Limited to 60 calls per hour per workspace. */
	suggestClipTitles(params: SuggestClipTitlesParams, options?: RequestOptions): Promise<SuggestClipTitlesResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/title/suggest", params, options);
	}

	/** Rename a clip. Saves the clip's title and highlighted phrases, also in its edit. Render again to get the new title in the file. */
	renameClip(params: RenameClipParams, options?: RequestOptions): Promise<RenameClipResult> {
		return this.#call("PUT", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/title", params, options);
	}

	/** Check the next part. Says whether a next part, starting where the clip ends, can be made from the same source. */
	getNextPart(params: GetNextPartParams, options?: RequestOptions): Promise<GetNextPartResult> {
		return this.#call("GET", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/next-part", params, options);
	}

	/** Create the next part. Makes a free clip that starts where this one ends, with about the same length and the same edit plus a removable PART N text. Returns the existing one when it was already made. */
	createNextPart(params: CreateNextPartParams, options?: RequestOptions): Promise<CreateNextPartResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/next-part", params, options);
	}

	/** Render a clip. Starts rendering a clip to MP4, with its template when it has one. Poll the returned `id` with `GET /renders/{renderId}`. An identical finished render answers `200` with a ready `download_url` right away. */
	renderClip(params: RenderClipParams, options?: RequestOptions): Promise<RenderClipResult> {
		return this.#call("POST", "/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/render", params, options);
	}

	/** List monitors. Lists the channels this workspace monitors, newest first. A `live` monitor also says whether the channel is on air and what its next batch costs. */
	listMonitors(params: ListMonitorsParams = {}, options?: RequestOptions): Promise<ListMonitorsResult> {
		return this.#call("GET", "/monitors", params, options);
	}

	/** Create a monitor. Starts clipping a YouTube, Twitch or Kick channel, given by `channel` or `creator_id`. A `live` monitor is charged per 10-minute batch of a broadcast. Create it with `enabled: false` to clip a 24/7 stream only between `start` and `stop`. Limited to 10 calls per minute. */
	createMonitor(params: CreateMonitorParams, options?: RequestOptions): Promise<CreateMonitorResult> {
		return this.#call("POST", "/monitors", params, options);
	}

	/** Search channels. Finds up to 20 YouTube, Twitch or Kick channels by name. Pass a result's `creator_id` to `POST /monitors`. Limited to 30 calls per minute. */
	searchChannels(params: SearchChannelsParams, options?: RequestOptions): Promise<SearchChannelsResult> {
		return this.#call("GET", "/monitors/search", params, options);
	}

	/** Discover live channels. Returns up to 6 channels live right now, most watched first, with the price of a 10-minute batch of each. It favors Portuguese-speaking channels on Twitch and Kick, so use `GET /monitors/search` for any other. */
	discoverLives(options?: RequestOptions): Promise<DiscoverLivesResult> {
		return this.#call("GET", "/monitors/discover", {}, options);
	}

	/** Get a monitor. Returns a monitor and whether it is on. */
	getMonitor(params: GetMonitorParams, options?: RequestOptions): Promise<GetMonitorResult> {
		return this.#call("GET", "/monitors/{id}", params, options);
	}

	/** Update a monitor. Changes only the fields sent, and `null` clears `template_id` and the duration limits. `enabled` follows the rules of `start` and `stop`. */
	updateMonitor(params: UpdateMonitorParams, options?: RequestOptions): Promise<UpdateMonitorResult> {
		return this.#call("PATCH", "/monitors/{id}", params, options);
	}

	/** Delete a monitor. Turns the monitor off and removes it, keeping the clips it made. Creating it again for the same channel and `type` brings it back with the same `id` and history. */
	deleteMonitor(params: DeleteMonitorParams, options?: RequestOptions): Promise<DeleteMonitorResult> {
		return this.#call("DELETE", "/monitors/{id}", params, options);
	}

	/** Delete monitors. Stops and deletes many monitors at once. Their clips stay. */
	deleteMonitors(params: DeleteMonitorsParams, options?: RequestOptions): Promise<DeleteMonitorsResult> {
		return this.#call("POST", "/monitors/bulk-delete", params, options);
	}

	/** Start monitoring. Turns the monitor on. A channel already live is recorded within about a minute, and only what airs from then on is clipped. */
	startMonitor(params: StartMonitorParams, options?: RequestOptions): Promise<StartMonitorResult> {
		return this.#call("POST", "/monitors/{id}/start", params, options);
	}

	/** Stop monitoring. Turns the monitor off, so no new batch is clipped or charged. A monitor must stay on for 10 minutes before it can be stopped, or it answers `409 MINIMUM_MONITORING_TIME`. */
	stopMonitor(params: StopMonitorParams, options?: RequestOptions): Promise<StopMonitorResult> {
		return this.#call("POST", "/monitors/{id}/stop", params, options);
	}

	/** List broadcasts. Lists the broadcasts of a `live` monitor, newest first. One with `ended_at: null` is on air and gets new clips every 10 minutes. A `video` monitor has no broadcasts: its clips arrive as regular submissions in `GET /videos`. */
	listBroadcasts(params: ListBroadcastsParams, options?: RequestOptions): Promise<ListBroadcastsResult> {
		return this.#call("GET", "/monitors/{id}/broadcasts", params, options);
	}

	/** Get a broadcast. Returns a broadcast with its clips, ratings and credits charged. While it is on air, `next_batch` says when the next clips land. */
	getBroadcast(params: GetBroadcastParams, options?: RequestOptions): Promise<GetBroadcastResult> {
		return this.#call("GET", "/monitors/{id}/broadcasts/{broadcastId}", params, options);
	}

	/** List broadcast clip IDs. Returns the IDs of every broadcast clip that matches the filters, unpaginated and in list order. Use it to pick clips for `apply_template` or a bulk delete. */
	listBroadcastClipIds(params: ListBroadcastClipIdsParams, options?: RequestOptions): Promise<ListBroadcastClipIdsResult> {
		return this.#call("GET", "/monitors/{id}/broadcasts/{broadcastId}/clips/ids", params, options);
	}

	/** List broadcast clips. Lists the clips of a broadcast, best rated first. While it is on air, new clips land every 10 minutes. Answers `410` once the recording was deleted. */
	listBroadcastClips(params: ListBroadcastClipsParams, options?: RequestOptions): Promise<ListBroadcastClipsResult> {
		return this.#call("GET", "/monitors/{id}/broadcasts/{broadcastId}/clips", params, options);
	}

	/** Apply a template to broadcast clips. Starts applying a template to all or some clips of a broadcast. To template every future clip, set `template_id` on the monitor instead. One batch runs at a time per account, so another answers `429`. */
	applyBroadcastTemplate(params: ApplyBroadcastTemplateParams, options?: RequestOptions): Promise<ApplyBroadcastTemplateResult> {
		return this.#call("POST", "/monitors/{id}/broadcasts/{broadcastId}/clips/apply_template", params, options);
	}

	/** Get broadcast template progress. Returns the progress of the latest `apply_template` batch on this broadcast. It answers `404 NO_ACTIVE_JOB` once the batch is 10 minutes past its last update, and the clips keep their templates. */
	getBroadcastTemplateJob(params: GetBroadcastTemplateJobParams, options?: RequestOptions): Promise<GetBroadcastTemplateJobResult> {
		return this.#call("GET", "/monitors/{id}/broadcasts/{broadcastId}/clips/apply_template", params, options);
	}

	/** Get a broadcast clip. Returns one clip of a broadcast. Answers `410` once the recording was deleted. */
	getBroadcastClip(params: GetBroadcastClipParams, options?: RequestOptions): Promise<GetBroadcastClipResult> {
		return this.#call("GET", "/monitors/{id}/broadcasts/{broadcastId}/clips/{clipId}", params, options);
	}

	/** Delete a broadcast clip. Deletes a broadcast clip and its edit, keeping its renders. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while it has a scheduled post. */
	deleteBroadcastClip(params: DeleteBroadcastClipParams, options?: RequestOptions): Promise<DeleteBroadcastClipResult> {
		return this.#call("DELETE", "/monitors/{id}/broadcasts/{broadcastId}/clips/{clipId}", params, options);
	}

	/** Delete broadcast clips. Deletes many clips of a broadcast at once. Unknown IDs are ignored, and clips with a scheduled post are kept. */
	deleteBroadcastClips(params: DeleteBroadcastClipsParams, options?: RequestOptions): Promise<DeleteBroadcastClipsResult> {
		return this.#call("POST", "/monitors/{id}/broadcasts/{broadcastId}/clips/bulk-delete", params, options);
	}

	/** Render a broadcast clip. Starts rendering a broadcast clip to MP4, with its template when it has one. Poll the returned `id` with `GET /renders/{renderId}`. An identical finished render answers `200` with a ready `download_url` right away. */
	renderBroadcastClip(params: RenderBroadcastClipParams, options?: RequestOptions): Promise<RenderBroadcastClipResult> {
		return this.#call("POST", "/monitors/{id}/broadcasts/{broadcastId}/clips/{clipId}/render", params, options);
	}

	/** List strategies. Lists CutPro's ready-made strategies first, then the workspace's own. */
	listStrategies(params: ListStrategiesParams = {}, options?: RequestOptions): Promise<ListStrategiesResult> {
		return this.#call("GET", "/strategies", params, options);
	}

	/** Create a strategy. Saves how clips are picked, titled and sized. Needs a plan with custom strategies. */
	createStrategy(params: CreateStrategyParams, options?: RequestOptions): Promise<CreateStrategyResult> {
		return this.#call("POST", "/strategies", params, options);
	}

	/** Get a strategy. Returns one of the workspace's strategies or of CutPro's ready-made ones. */
	getStrategy(params: GetStrategyParams, options?: RequestOptions): Promise<GetStrategyResult> {
		return this.#call("GET", "/strategies/{id}", params, options);
	}

	/** Update a strategy. Changes only the fields sent. Submissions already made keep the settings they ran with. */
	updateStrategy(params: UpdateStrategyParams, options?: RequestOptions): Promise<UpdateStrategyResult> {
		return this.#call("PATCH", "/strategies/{id}", params, options);
	}

	/** Delete a strategy. Deletes a strategy. Answers `409 STRATEGY_IN_USE` while a monitor uses it. */
	deleteStrategy(params: DeleteStrategyParams, options?: RequestOptions): Promise<DeleteStrategyResult> {
		return this.#call("DELETE", "/strategies/{id}", params, options);
	}

	/** Delete strategies. Deletes many strategies at once. One a monitor uses comes back in `failed`. */
	deleteStrategies(params: DeleteStrategiesParams, options?: RequestOptions): Promise<DeleteStrategiesResult> {
		return this.#call("POST", "/strategies/bulk-delete", params, options);
	}

	/** List templates. Lists your editing templates, or CutPro's public ones with `filter=public`. Pass a template's `id` to `apply_template`. */
	listTemplates(params: ListTemplatesParams = {}, options?: RequestOptions): Promise<ListTemplatesResult> {
		return this.#call("GET", "/templates", params, options);
	}

	/** Create a template. Saves a private template in the workspace. To copy one, send the `document` of `GET /templates/{id}`. */
	createTemplate(params: CreateTemplateParams, options?: RequestOptions): Promise<CreateTemplateResult> {
		return this.#call("POST", "/templates", params, options);
	}

	/** Get a template. Returns one of the workspace's templates, or a public one, with the `document` it applies. */
	getTemplate(params: GetTemplateParams, options?: RequestOptions): Promise<GetTemplateResult> {
		return this.#call("GET", "/templates/{id}", params, options);
	}

	/** Update a template. Changes only the fields sent, and only those present in `document`. Clips already edited with it stay as they are. A public template cannot be changed: copy it first. */
	updateTemplate(params: UpdateTemplateParams, options?: RequestOptions): Promise<UpdateTemplateResult> {
		return this.#call("PATCH", "/templates/{id}", params, options);
	}

	/** Delete a template. Deletes one of the workspace's templates. Clips already edited with it stay as they are. */
	deleteTemplate(params: DeleteTemplateParams, options?: RequestOptions): Promise<DeleteTemplateResult> {
		return this.#call("DELETE", "/templates/{id}", params, options);
	}

	/** Delete templates. Deletes many of the workspace's templates at once. Clips already edited with them stay as they are. */
	deleteTemplates(params: DeleteTemplatesParams, options?: RequestOptions): Promise<DeleteTemplatesResult> {
		return this.#call("POST", "/templates/bulk-delete", params, options);
	}

	/** Editing manual. Read once before editing: units, element aliases, how to target elements, every `editSequence` command with its fields, the analyses and the jobs. The text is in Portuguese. */
	editQuickstart(options?: RequestOptions): Promise<EditQuickstartResult> {
		return this.#call("GET", "/edits/quickstart", {}, options);
	}

	/** Search the editor's libraries. Music, sound effects, stock images, fonts or ready-made scenes, with the IDs the add commands of `editSequence` take. */
	searchEditLibrary(params: SearchEditLibraryParams, options?: RequestOptions): Promise<SearchEditLibraryResult> {
		return this.#call("GET", "/edits/{edit_id}/library", params, options);
	}

	/** Describe a sequence. The timeline in a few tokens: one line per element with its alias, type, time, track and on-screen box, plus warnings about hidden captions. Filter by time window and element type. */
	describeEdit(params: DescribeEditParams, options?: RequestOptions): Promise<DescribeEditResult> {
		return this.#call("GET", "/edits/{edit_id}/describe", params, options);
	}

	/** Get one element. One element in full, as JSON, with its current framing; the field names are the ones `update_element` takes. */
	getEditElement(params: GetEditElementParams, options?: RequestOptions): Promise<GetEditElementResult> {
		return this.#call("GET", "/edits/{edit_id}/elements/{element}", params, options);
	}

	/** Analyze a sequence. Speech with times (search it with `query`), silent stretches, scene cuts, faces and who speaks, or one element's audio, in timeline seconds. */
	analyzeEdit(params: AnalyzeEditParams, options?: RequestOptions): Promise<AnalyzeEditResult> {
		return this.#call("GET", "/edits/{edit_id}/analyze", params, options);
	}

	/** Edit a sequence by commands. Runs commands in order, all or nothing: a failing command changes nothing and answers its index, the fix and the closest valid names. Returns only what changed, the new `revision` and what looks wrong on screen. Pass the `revision` you read as `base` to refuse the batch when the sequence changed since. People with the edit open see the change right away, credited to this key. */
	editSequence(params: EditSequenceParams, options?: RequestOptions): Promise<EditSequenceResult> {
		return this.#call("POST", "/edits/{edit_id}/edit", params, options);
	}

	/** Preview a sequence. One low-resolution image of the sequence at several instants: source frames placed in each element's box, with text, captions and shapes drawn over them and every element labeled by alias. Filters, masks and effects are not drawn. */
	previewEdit(params: PreviewEditParams, options?: RequestOptions): Promise<PreviewEditResult> {
		return this.#call("GET", "/edits/{edit_id}/preview", params, options);
	}

	/** Start an editing job. Captions from speech, caption translation, silence cut, auto reframe or a template, on the whole sequence. A job that costs credits first answers `quote` with the price and runs when called again with that `credits`; `processing` is followed with `getEditJob`, then this call again applies the result at no new cost. */
	startEditJob(params: StartEditJobParams, options?: RequestOptions): Promise<StartEditJobResult> {
		return this.#call("POST", "/edits/{edit_id}/jobs", params, options);
	}

	/** Get an editing job. Where captions or a translation stand for this sequence: `processing` while the worker runs, `ready` to apply with `startEditJob`, `missing` when it was never started. */
	getEditJob(params: GetEditJobParams, options?: RequestOptions): Promise<GetEditJobResult> {
		return this.#call("GET", "/edits/{edit_id}/jobs/{kind}", params, options);
	}

	/** List an edit's sequences. The timelines of one edit, main first: the main one is what renders and posts use, the others are versions such as a vertical cut. */
	listEditSequences(params: ListEditSequencesParams, options?: RequestOptions): Promise<ListEditSequencesResult> {
		return this.#call("GET", "/edits/{edit_id}/sequences", params, options);
	}

	/** Get a sequence. The whole document of one sequence and its `revision`, which `POST /edits/{edit_id}/sequences/{sequence_id}/ops` takes as `base`. */
	getEditSequence(params: GetEditSequenceParams, options?: RequestOptions): Promise<GetEditSequenceResult> {
		return this.#call("GET", "/edits/{edit_id}/sequences/{sequence_id}", params, options);
	}

	/** Edit a sequence. Applies a batch of operations to a sequence. Pass the `revision` you read as `base`: if someone changed the sequence since, the batch is still applied when nobody touched the same elements or settings, and `409 EDIT_CONFLICT` answers when someone did. `409 EDIT_OUTDATED` means the sequence changed in a way the batch cannot be applied on: read it again and resend. People with the edit open see the change right away, credited to this key. */
	applyEditOps(params: ApplyEditOpsParams, options?: RequestOptions): Promise<ApplyEditOpsResult> {
		return this.#call("POST", "/edits/{edit_id}/sequences/{sequence_id}/ops", params, options);
	}

	/** List a sequence's versions. The sequence's history, newest first. A version is one author's changes with no long pause between them, cut every 10 minutes, at a restore and at a named version; `revision` is where it ended. `start` is the revision the history begins at. Changes made before the history existed are not listed. */
	listEditVersions(params: ListEditVersionsParams, options?: RequestOptions): Promise<ListEditVersionsResult> {
		return this.#call("GET", "/edits/{edit_id}/sequences/{sequence_id}/versions", params, options);
	}

	/** Get a sequence as it was. The whole document of the sequence at an earlier `revision`, in the shape `GET /edits/{edit_id}/sequences/{sequence_id}` returns. */
	getEditVersion(params: GetEditVersionParams, options?: RequestOptions): Promise<GetEditVersionResult> {
		return this.#call("GET", "/edits/{edit_id}/sequences/{sequence_id}/versions/{revision}", params, options);
	}

	/** Restore a version. Brings the sequence's timeline back to an earlier `revision` as a new change, listed in its versions and undone by restoring the version before it. The cover stays as it is. Pass the sequence's current `revision` as `base`; `409 EDIT_CONFLICT` answers when it changed since. People with the edit open see the change right away. */
	restoreEditVersion(params: RestoreEditVersionParams, options?: RequestOptions): Promise<RestoreEditVersionResult> {
		return this.#call("POST", "/edits/{edit_id}/sequences/{sequence_id}/versions/{revision}/restore", params, options);
	}

	/** List a sequence's comments. Comments pinned to a moment of the sequence (`time` in seconds, `end` for a range), in timeline order, each with its replies. `status` filters open or resolved threads; `open` counts the unresolved ones either way. */
	listEditComments(params: ListEditCommentsParams, options?: RequestOptions): Promise<ListEditCommentsResult> {
		return this.#call("GET", "/edits/{edit_id}/sequences/{sequence_id}/comments", params, options);
	}

	/** Comment on a sequence. Pins a comment to a moment of the sequence (`time`), or replies to a thread with `parent_id`. People with the edit open see it right away and the project's other people get a notice, credited to this key. */
	createEditComment(params: CreateEditCommentParams, options?: RequestOptions): Promise<CreateEditCommentResult> {
		return this.#call("POST", "/edits/{edit_id}/sequences/{sequence_id}/comments", params, options);
	}

	/** Get a comment. Returns a thread by its first comment, with every reply. */
	getEditComment(params: GetEditCommentParams, options?: RequestOptions): Promise<GetEditCommentResult> {
		return this.#call("GET", "/edits/{edit_id}/sequences/{sequence_id}/comments/{comment_id}", params, options);
	}

	/** Edit, resolve or reopen a comment. `body` changes a comment written with this key. `resolved` closes or reopens a thread, on its first comment only. */
	updateEditComment(params: UpdateEditCommentParams, options?: RequestOptions): Promise<UpdateEditCommentResult> {
		return this.#call("PATCH", "/edits/{edit_id}/sequences/{sequence_id}/comments/{comment_id}", params, options);
	}

	/** Delete a comment. Deletes a comment written with this key; deleting a thread's first comment takes its replies with it. */
	deleteEditComment(params: DeleteEditCommentParams, options?: RequestOptions): Promise<DeleteEditCommentResult> {
		return this.#call("DELETE", "/edits/{edit_id}/sequences/{sequence_id}/comments/{comment_id}", params, options);
	}

	/** Delete comments. Deletes many comments written with this key at once; a thread's first comment takes its replies with it. */
	deleteEditComments(params: DeleteEditCommentsParams, options?: RequestOptions): Promise<DeleteEditCommentsResult> {
		return this.#call("POST", "/edits/{edit_id}/sequences/{sequence_id}/comments/bulk-delete", params, options);
	}

	/** Get render limits. Returns the renders in progress and the plan's render limits. Renders past `max_concurrent` are accepted and wait in the queue. */
	getRenderLimits(options?: RequestOptions): Promise<GetRenderLimitsResult> {
		return this.#call("GET", "/renders/limits", {}, options);
	}

	/** Render an edit. Renders an edit to a video (MP4 by default, or MOV), a GIF or its audio alone. Edits never expire, so this makes a fresh file of any clip, however old. Each call makes one file: ask again with another `format` for the audio or a GIF of the same edit. An identical finished render answers `200` with a ready `download_url` right away. */
	createRender(params: CreateRenderParams, options?: RequestOptions): Promise<CreateRenderResult> {
		return this.#call("POST", "/renders", params, options);
	}

	/** List renders. Lists the workspace's renders, newest first. */
	listRenders(params: ListRendersParams = {}, options?: RequestOptions): Promise<ListRendersResult> {
		return this.#call("GET", "/renders", params, options);
	}

	/** Create a bulk download. Starts zipping up to 500 finished renders into one file. Poll the returned job until `status` is `completed`, then download the zip. Renders from other workspaces are skipped, and the job fails with `NO_VALID_RENDERS` when none is left. */
	createBulkDownload(params: CreateBulkDownloadParams, options?: RequestOptions): Promise<CreateBulkDownloadResult> {
		return this.#call("POST", "/renders/bulk-download", params, options);
	}

	/** Get a bulk download. Returns the state of a bulk download. Poll it every 5 to 10 seconds until `status` is `completed`. */
	getBulkDownload(params: GetBulkDownloadParams, options?: RequestOptions): Promise<GetBulkDownloadResult> {
		return this.#call("GET", "/renders/bulk-download/{jobId}", params, options);
	}

	/** Get a render. Returns the status and progress of a render. Poll it every 5 to 10 seconds until `status` is `completed` or `failed`. */
	getRender(params: GetRenderParams, options?: RequestOptions): Promise<GetRenderResult> {
		return this.#call("GET", "/renders/{renderId}", params, options);
	}

	/** Delete a render. Cancels a render in progress, or deletes a finished one so it can no longer be fetched or downloaded. */
	deleteRender(params: DeleteRenderParams, options?: RequestOptions): Promise<DeleteRenderResult> {
		return this.#call("DELETE", "/renders/{renderId}", params, options);
	}

	/** Delete renders. Deletes many finished renders at once, and cancels the ones still in progress. */
	deleteRenders(params: DeleteRendersParams, options?: RequestOptions): Promise<DeleteRendersResult> {
		return this.#call("POST", "/renders/bulk-delete", params, options);
	}

	/** Download a render. Returns a URL to download the finished MP4, valid for one hour. Answers `409` while the render is still running: wait for `GET /renders/{renderId}` to say `completed`. Answers `410` once the file expired: render the `edit_id` again with `POST /renders`. */
	downloadRender(params: DownloadRenderParams, options?: RequestOptions): Promise<DownloadRenderResult> {
		return this.#call("GET", "/renders/{renderId}/download", params, options);
	}

	/** List connections. Lists the social accounts of the workspace, with their profile and audience. Each `id` is a `connection_id` to post to. Only working accounts come by default. Pass `status=disconnected` for the ones a network dropped, which need `POST /connections/link` with their `id`. */
	listConnections(params: ListConnectionsParams = {}, options?: RequestOptions): Promise<ListConnectionsResult> {
		return this.#call("GET", "/connections", params, options);
	}

	/** Disconnect connections. Disconnects many social accounts at once and frees their slots in the plan. */
	deleteConnections(params: DeleteConnectionsParams, options?: RequestOptions): Promise<DeleteConnectionsResult> {
		return this.#call("POST", "/connections/bulk-delete", params, options);
	}

	/** Disconnect a connection. Disconnects a social account from the workspace and frees its slot in the plan. Disconnecting an account that is already disconnected succeeds. To connect it again, create a new connect link. */
	deleteConnection(params: DeleteConnectionParams, options?: RequestOptions): Promise<DeleteConnectionResult> {
		return this.#call("DELETE", "/connections/{id}", params, options);
	}

	/** Get a connection. Returns an account with its latest audience numbers, including one the network dropped. An account disconnected on purpose answers `CONNECTION_NOT_FOUND`. */
	getConnection(params: GetConnectionParams, options?: RequestOptions): Promise<GetConnectionResult> {
		return this.#call("GET", "/connections/{id}", params, options);
	}

	/** Create a connect link. Returns a link that opens the network's sign-in and connects the account to this workspace. Whoever opens it needs no cut.pro account, so you can send it to your own clients. The link works once and expires in 24 hours. */
	getConnectionLink(params: GetConnectionLinkParams, options?: RequestOptions): Promise<GetConnectionLinkResult> {
		return this.#call("POST", "/connections/link", params, options);
	}

	/** Create a Telegram code. Starts connecting a Telegram channel or group, which has no sign-in page. For a channel, the person opens `channel_url` to add the bot as an admin and posts `connect_code` there. For a group, opening `group_url` does both. Then call `POST /connections/telegram/confirm`. The code lasts 30 minutes and is the same for the whole workspace until it is used. */
	createTelegramCode(options?: RequestOptions): Promise<CreateTelegramCodeResult> {
		return this.#call("POST", "/connections/telegram", {}, options);
	}

	/** Confirm a Telegram chat. Connects the channel or group where the code was posted. While it answers `TELEGRAM_CODE_NOT_SEEN`, wait a few seconds and call it again. */
	confirmTelegramConnection(options?: RequestOptions): Promise<ConfirmTelegramConnectionResult> {
		return this.#call("POST", "/connections/telegram/confirm", {}, options);
	}

	/** Create a post. Publishes clips or images to one or more connected accounts, now or at `scheduled_at`. Poll `GET /posts/{id}` until every item is `completed` or `failed`. Each target's `metadata` uses the network's own field names (such as `privacyLevel` or `categoryId`), forwarded as is. An entry without media is a text post, only on networks that take one. */
	createPost(params: CreatePostParams, options?: RequestOptions): Promise<CreatePostResult> {
		return this.#call("POST", "/posts", params, options);
	}

	/** List posts. Lists the workspace's posts, newest first, with the status of each item. */
	listPosts(params: ListPostsParams = {}, options?: RequestOptions): Promise<ListPostsResult> {
		return this.#call("GET", "/posts", params, options);
	}

	/** Write a description. Writes the post text for each network from the clip's speech, the images or a title, ready for the `metadata` of `POST /posts`. It usually costs 0 or 1 credit. The style comes from `style`, else `preset_id`, else the workspace's default preset. */
	writePostDescription(params: WritePostDescriptionParams, options?: RequestOptions): Promise<WritePostDescriptionResult> {
		return this.#call("POST", "/posts/description", params, options);
	}

	/** List description styles. Lists the workspace's saved styles for `POST /posts/description`, and the default one. In a style, `hashtags` is how many to add, `language: auto` follows the clip's speech and `instructions` is free text the AI follows. `template` lays out `{{hook}}`, `{{body}}`, `{{cta}}`, `{{hashtags}}` and `{{title}}`, and empty uses the default layout. */
	listDescriptionPresets(options?: RequestOptions): Promise<ListDescriptionPresetsResult> {
		return this.#call("GET", "/posts/description/presets", {}, options);
	}

	/** Save description styles. Replaces the whole list of styles. Every `id` must be unique and `default_preset_id` must be in the list. */
	saveDescriptionPresets(params: SaveDescriptionPresetsParams, options?: RequestOptions): Promise<SaveDescriptionPresetsResult> {
		return this.#call("PUT", "/posts/description/presets", params, options);
	}

	/** List used hashtags. Returns up to 20 hashtags from your last 500 posts, most used first. */
	listUsedHashtags(params: ListUsedHashtagsParams = {}, options?: RequestOptions): Promise<ListUsedHashtagsResult> {
		return this.#call("GET", "/posts/hashtags", params, options);
	}

	/** Get posting usage. Returns how many posts each account has today and how many more it can take. Days follow the key owner's timezone, and scheduled posts count on the day they go out. */
	getPostUsage(options?: RequestOptions): Promise<GetPostUsageResult> {
		return this.#call("GET", "/posts/usage", {}, options);
	}

	/** Get posting availability. Returns how many posts each account has on each day of a range, to find days with room before scheduling. Ranges stop at 92 days. */
	getPostAvailability(params: GetPostAvailabilityParams, options?: RequestOptions): Promise<GetPostAvailabilityResult> {
		return this.#call("GET", "/posts/availability", params, options);
	}

	/** Get best times. Suggests when each account should post next: the next full hour, moved past the night when its followers are offline. Accounts that cannot post are left out. */
	getBestPostTime(params: GetBestPostTimeParams, options?: RequestOptions): Promise<GetBestPostTimeResult> {
		return this.#call("GET", "/posts/best-time", params, options);
	}

	/** Get a post. Returns a post and the status of every item. Poll it until each item is `completed` or `failed`. */
	getPost(params: GetPostParams, options?: RequestOptions): Promise<GetPostResult> {
		return this.#call("GET", "/posts/{id}", params, options);
	}

	/** Cancel a post. Cancels every item not published yet. Items already published stay live on their network. */
	cancelPost(params: CancelPostParams, options?: RequestOptions): Promise<CancelPostResult> {
		return this.#call("DELETE", "/posts/{id}", params, options);
	}

	/** Update a post. Changes the time or the items of a post that are not published yet. Send `scheduled_at`, `items` or both. `items` is the final list: waiting items left out are cancelled, and items already publishing or published are never touched. */
	updatePost(params: UpdatePostParams, options?: RequestOptions): Promise<UpdatePostResult> {
		return this.#call("PATCH", "/posts/{id}", params, options);
	}

	/** Cancel posts. Cancels every item not published yet of many posts at once. Items already published stay live on their network. */
	cancelPosts(params: CancelPostsParams, options?: RequestOptions): Promise<CancelPostsResult> {
		return this.#call("POST", "/posts/bulk-delete", params, options);
	}

	/** Reschedule items. Moves waiting items so the earliest goes out at `scheduled_at`, keeping the spacing between them. To change accounts or texts, use `PATCH /posts/{id}`. */
	reschedulePostItems(params: ReschedulePostItemsParams, options?: RequestOptions): Promise<ReschedulePostItemsResult> {
		return this.#call("POST", "/posts/{id}/reschedule", params, options);
	}

	/** Publish a post. Publishes a `pending` or `failed` post right away, such as a scheduled post you want out early. */
	publishPost(params: PublishPostParams, options?: RequestOptions): Promise<PublishPostResult> {
		return this.#call("POST", "/posts/{id}/publish", params, options);
	}

	/** Retry an item. Publishes a `failed` item again, clearing its `error_code` and `render_id`. */
	retryPostItem(params: RetryPostItemParams, options?: RequestOptions): Promise<RetryPostItemResult> {
		return this.#call("POST", "/posts/{id}/items/{itemId}/retry", params, options);
	}

	/** Delete post items. Cancels many items of a post at once. A `completed` one is first deleted from its network, where the network allows it. */
	deletePostItems(params: DeletePostItemsParams, options?: RequestOptions): Promise<DeletePostItemsResult> {
		return this.#call("POST", "/posts/{id}/items/bulk-delete", params, options);
	}

	/** Delete a post item. Cancels an item so it never publishes. A `completed` item is first deleted from its network, where the network allows it. An item in `publishing` cannot be cancelled. */
	deletePostItem(params: DeletePostItemParams, options?: RequestOptions): Promise<DeletePostItemResult> {
		return this.#call("DELETE", "/posts/{id}/items/{itemId}", params, options);
	}

	/** List post analytics. Lists every post of the connected accounts with its current numbers: videos, photos, carousels, stories and text posts, the ones made through Cut.Pro and the ones published on the network directly. Filter by account, network, format, origin and publish date, and sort by any metric. `GET /analytics/posts/{id}` adds watch time, retention, traffic sources and how the numbers grew. */
	listPostAnalytics(params: ListPostAnalyticsParams = {}, options?: RequestOptions): Promise<ListPostAnalyticsResult> {
		return this.#call("GET", "/analytics/posts", params, options);
	}

	/** Get post analytics. Returns one post with every number the network gives for it, a video's retention and traffic sources where available, and `growth`: its totals hour by hour in the first two days and day by day after. Compare it with `typical` in `GET /analytics/accounts/{id}` to tell a weak post from a normal one. */
	getPostAnalytics(params: GetPostAnalyticsParams, options?: RequestOptions): Promise<GetPostAnalyticsResult> {
		return this.#call("GET", "/analytics/posts/{id}", params, options);
	}

	/** Refresh post analytics. Reads the post's numbers from the network on the next run, within 5 minutes, instead of waiting for `next_collection_at`. Then read `GET /analytics/posts/{id}` once `collected_at` moves. Takes one refresh per post every 15 minutes. TikTok updates its own numbers with a delay of up to an hour. */
	refreshPostAnalytics(params: RefreshPostAnalyticsParams, options?: RequestOptions): Promise<RefreshPostAnalyticsResult> {
		return this.#call("POST", "/analytics/posts/{id}/refresh", params, options);
	}

	/** List account analytics. Lists the connected accounts, live channels included, with their audience, what they gained in the period, and what a post on each usually does. */
	listAccountAnalytics(params: ListAccountAnalyticsParams = {}, options?: RequestOptions): Promise<ListAccountAnalyticsResult> {
		return this.#call("GET", "/analytics/accounts", params, options);
	}

	/** Get account analytics. Returns one account with `growth`: followers, views gained and posts published per day, week or month. */
	getAccountAnalytics(params: GetAccountAnalyticsParams, options?: RequestOptions): Promise<GetAccountAnalyticsResult> {
		return this.#call("GET", "/analytics/accounts/{id}", params, options);
	}

	/** Refresh account analytics. Reads the account's followers and counts from the network now. Takes one refresh per account every 15 minutes. `refreshed` is `false` when the network did not answer, and the last numbers stay. */
	refreshAccountAnalytics(params: RefreshAccountAnalyticsParams, options?: RequestOptions): Promise<RefreshAccountAnalyticsResult> {
		return this.#call("POST", "/analytics/accounts/{id}/refresh", params, options);
	}

	/** Get analytics summary. Sums what the accounts gained in a period next to the period of the same length before it, split by network and by day, with the posts that gained the most views. Views come from every post, including ones published before the period. */
	getAnalyticsSummary(params: GetAnalyticsSummaryParams = {}, options?: RequestOptions): Promise<GetAnalyticsSummaryResult> {
		return this.#call("GET", "/analytics/summary", params, options);
	}

	/** Get analytics breakdown. Groups the posts published in a period by weekday, hour, network, format or video length, with their average views and engagement, to see what works. Weekdays and hours follow the key owner's timezone. Numbers are lifetime, so recent posts weigh less until they mature. */
	getAnalyticsBreakdown(params: GetAnalyticsBreakdownParams, options?: RequestOptions): Promise<GetAnalyticsBreakdownResult> {
		return this.#call("GET", "/analytics/breakdown", params, options);
	}

	/** Start an upload. Returns a `media_id` and a URL to PUT a video or audio file to, then call `POST /transcriptions`. Files can be as large as your plan's upload limit and free storage allow. */
	createTranscriptionUpload(params: CreateTranscriptionUploadParams, options?: RequestOptions): Promise<CreateTranscriptionUploadResult> {
		return this.#call("POST", "/transcriptions/upload", params, options);
	}

	/** Create a transcription. Transcribes an uploaded file, charged per minute of audio. Answers `202` while it runs, so poll `GET /transcriptions/{transcriptionId}` until `ready`. Answers `200` right away when the file was already transcribed, at no charge, or has no speech. */
	createTranscription(params: CreateTranscriptionParams, options?: RequestOptions): Promise<CreateTranscriptionResult> {
		return this.#call("POST", "/transcriptions", params, options);
	}

	/** List transcriptions. Lists the workspace's transcriptions, newest first. */
	listTranscriptions(params: ListTranscriptionsParams = {}, options?: RequestOptions): Promise<ListTranscriptionsResult> {
		return this.#call("GET", "/transcriptions", params, options);
	}

	/** Transcribe a link. Transcribes a YouTube, TikTok, Instagram, Twitch or Kick video from its link, charged by its length. Poll the returned `id` until `ready`. `400 UNAVAILABLE` means the link cannot be read, while `502` and `503` are worth retrying. */
	importTranscription(params: ImportTranscriptionParams, options?: RequestOptions): Promise<ImportTranscriptionResult> {
		return this.#call("POST", "/transcriptions/import", params, options);
	}

	/** Get a transcription. Returns the state of a transcription. Poll it every 5 to 10 seconds while `status` is `processing`. */
	getTranscription(params: GetTranscriptionParams, options?: RequestOptions): Promise<GetTranscriptionResult> {
		return this.#call("GET", "/transcriptions/{transcriptionId}", params, options);
	}

	/** Delete a transcription. Deletes a transcription. Its media stays in the library, and transcribing it again is free. */
	deleteTranscription(params: DeleteTranscriptionParams, options?: RequestOptions): Promise<DeleteTranscriptionResult> {
		return this.#call("DELETE", "/transcriptions/{transcriptionId}", params, options);
	}

	/** Get the transcript. Returns the transcript as timed JSON cues. Answers `409 TRANSCRIPTION_NOT_READY` until the job is `ready`. */
	getTranscriptionCues(params: GetTranscriptionCuesParams, options?: RequestOptions): Promise<GetTranscriptionCuesResult> {
		return this.#call("GET", "/transcriptions/{transcriptionId}/transcript", params, options);
	}

	/** Update the transcript. Replaces the text of each cue to fix misheard words, keeping the timings. Both transcript formats return the corrected text from then on. */
	updateTranscriptionCues(params: UpdateTranscriptionCuesParams, options?: RequestOptions): Promise<UpdateTranscriptionCuesResult> {
		return this.#call("PUT", "/transcriptions/{transcriptionId}/transcript", params, options);
	}

	/** Download a transcription file. Returns the transcript as a subtitle file, not JSON. Answers `409 TRANSCRIPTION_NOT_READY` until the job is `ready`. */
	downloadTranscription(params: DownloadTranscriptionParams, options?: RequestOptions): Promise<DownloadTranscriptionResult> {
		return this.#call("GET", "/transcriptions/{transcriptionId}/download", params, options);
	}

	/** Delete transcriptions. Deletes many transcriptions at once. Their media stays in the library, and transcribing it again is free. */
	deleteTranscriptions(params: DeleteTranscriptionsParams, options?: RequestOptions): Promise<DeleteTranscriptionsResult> {
		return this.#call("POST", "/transcriptions/bulk-delete", params, options);
	}

	/** Get the catalog. Returns every trait option, the defaults, the prices and the source video limits. Prices can change, so read them here instead of hardcoding them. */
	getPersonaCatalog(options?: RequestOptions): Promise<GetPersonaCatalogResult> {
		return this.#call("GET", "/personas/catalog", {}, options);
	}

	/** List presets. Lists ready-made characters whose photo already exists. Using one makes a persona for free. */
	listPersonaPresets(params: ListPersonaPresetsParams = {}, options?: RequestOptions): Promise<ListPersonaPresetsResult> {
		return this.#call("GET", "/personas/presets", params, options);
	}

	/** Use a preset. Creates a persona from a ready-made character, for free and instantly. With `name` it is saved and ready for videos, otherwise it is a `draft` to save later. */
	createPersonaFromPreset(params: CreatePersonaFromPresetParams, options?: RequestOptions): Promise<CreatePersonaFromPresetResult> {
		return this.#call("POST", "/personas/presets/{presetId}/use", params, options);
	}

	/** Favorite a preset. Stars a ready-made character for the key's user, or removes the star with `favorite: false`. */
	favoritePersonaPreset(params: FavoritePersonaPresetParams, options?: RequestOptions): Promise<FavoritePersonaPresetResult> {
		return this.#call("PUT", "/personas/presets/{presetId}/favorite", params, options);
	}

	/** List personas. Lists the workspace's personas, newest first, drafts included. */
	listPersonas(params: ListPersonasParams = {}, options?: RequestOptions): Promise<ListPersonasResult> {
		return this.#call("GET", "/personas", params, options);
	}

	/** Create a persona. Creates a draft persona and starts generating its portrait and full-body photo, charged now even during free usage. Poll `GET /personas/{id}` every 5 seconds until `image_status` is `ready`. */
	createPersona(params: CreatePersonaParams, options?: RequestOptions): Promise<CreatePersonaResult> {
		return this.#call("POST", "/personas", params, options);
	}

	/** Upload a reference photo. Uploads a photo of the user's own face as `multipart/form-data`, to make a persona that looks like them. Pass the returned `id` in `face_ids` of `POST /personas` within 24 hours. Only the user's own adult face is allowed. JPEG, PNG, WebP or HEIC up to 10 MB, up to 6 photos per persona. */
	uploadPersonaFace(params: UploadPersonaFaceParams, options?: RequestOptions): Promise<UploadPersonaFaceResult> {
		return this.#call("POST", "/personas/faces", params, options);
	}

	/** Quote a swap video. Returns the price of putting a persona in a library video, for free. Send the same `credits`, `quality` and `style` to `POST /personas/{id}/videos`. The price depends only on the length, `quality` and `style`. A video refused at `standard` may still fit `high`. */
	quotePersonaSwap(params: QuotePersonaSwapParams, options?: RequestOptions): Promise<QuotePersonaSwapResult> {
		return this.#call("GET", "/personas/swap/quote", params, options);
	}

	/** Upload a source video. Returns a `media_id` and a URL to PUT an MP4 or MOV to, then call `POST /personas/sources/upload/complete`. A video already in the library needs no upload. */
	createPersonaSourceUpload(params: CreatePersonaSourceUploadParams, options?: RequestOptions): Promise<CreatePersonaSourceUploadResult> {
		return this.#call("POST", "/personas/sources/upload", params, options);
	}

	/** Complete a source upload. Registers the uploaded video in the library. Call it after the PUT returns `200`. */
	completePersonaSourceUpload(params: CompletePersonaSourceUploadParams, options?: RequestOptions): Promise<CompletePersonaSourceUploadResult> {
		return this.#call("POST", "/personas/sources/upload/complete", params, options);
	}

	/** Get a persona. Returns the persona with its photo. Poll it every 5 seconds while `image_status` is `generating`. */
	getPersona(params: GetPersonaParams, options?: RequestOptions): Promise<GetPersonaResult> {
		return this.#call("GET", "/personas/{id}", params, options);
	}

	/** Delete a persona. Deletes a persona and its videos. Edits made from its videos stay in the workspace. */
	deletePersona(params: DeletePersonaParams, options?: RequestOptions): Promise<DeletePersonaResult> {
		return this.#call("DELETE", "/personas/{id}", params, options);
	}

	/** Regenerate a persona. Generates the photo again as a new version, charged like a new photo. Send new `chips` to change traits, or a `note` such as "make the jacket red" to edit the current photo. A failed generation leaves the persona as it was, and earlier photos stay in `versions`. */
	regeneratePersona(params: RegeneratePersonaParams, options?: RequestOptions): Promise<RegeneratePersonaResult> {
		return this.#call("POST", "/personas/{id}/regenerate", params, options);
	}

	/** Restore a persona version. Makes an earlier photo from `versions` current again, with its traits, for free. Videos already made keep their photo. */
	restorePersonaVersion(params: RestorePersonaVersionParams, options?: RequestOptions): Promise<RestorePersonaVersionResult> {
		return this.#call("POST", "/personas/{id}/versions/{versionId}/restore", params, options);
	}

	/** Rate a persona photo. Rates a photo from `versions` up or down, or clears the rating with `null`. */
	ratePersonaVersion(params: RatePersonaVersionParams, options?: RequestOptions): Promise<RatePersonaVersionResult> {
		return this.#call("POST", "/personas/{id}/versions/{versionId}/feedback", params, options);
	}

	/** Rate a persona video. Rates a persona video up or down, or clears the rating with `null`. A `down` also cancels its scheduled posts. */
	ratePersonaVideo(params: RatePersonaVideoParams, options?: RequestOptions): Promise<RatePersonaVideoResult> {
		return this.#call("POST", "/personas/{id}/videos/{videoId}/feedback", params, options);
	}

	/** Save a persona. Names the persona and approves its photo, so it can be used in videos. On a saved persona it only renames it. */
	savePersona(params: SavePersonaParams, options?: RequestOptions): Promise<SavePersonaResult> {
		return this.#call("POST", "/personas/{id}/save", params, options);
	}

	/** Delete personas. Deletes many personas and their videos at once. Edits made from their videos stay in the workspace. */
	deletePersonas(params: DeletePersonasParams, options?: RequestOptions): Promise<DeletePersonasResult> {
		return this.#call("POST", "/personas/bulk-delete", params, options);
	}

	/** Create a persona video. Puts a saved persona in a library video in place of its person, keeping the scene, camera, motion and sound. Poll the returned video every 10 seconds until `ready`. Send the `credits` from `GET /personas/swap/quote`: a different price answers `409 PRICE_CHANGED`. It is charged even during free usage and refunded if it fails. */
	createPersonaVideo(params: CreatePersonaVideoParams, options?: RequestOptions): Promise<CreatePersonaVideoResult> {
		return this.#call("POST", "/personas/{id}/videos", params, options);
	}

	/** List persona videos. Lists the videos made with this persona, newest first. */
	listPersonaVideos(params: ListPersonaVideosParams, options?: RequestOptions): Promise<ListPersonaVideosResult> {
		return this.#call("GET", "/personas/{id}/videos", params, options);
	}

	/** Get a persona video. Returns a persona video. Poll it every 10 seconds while `status` is `processing`. */
	getPersonaVideo(params: GetPersonaVideoParams, options?: RequestOptions): Promise<GetPersonaVideoResult> {
		return this.#call("GET", "/personas/{id}/videos/{videoId}", params, options);
	}

	/** Delete a persona video. Deletes a finished video of the persona. One still `processing` answers `404`. */
	deletePersonaVideo(params: DeletePersonaVideoParams, options?: RequestOptions): Promise<DeletePersonaVideoResult> {
		return this.#call("DELETE", "/personas/{id}/videos/{videoId}", params, options);
	}

	/** Delete persona videos. Deletes many finished videos of the persona at once. One still `processing` comes back in `failed`. */
	deletePersonaVideos(params: DeletePersonaVideosParams, options?: RequestOptions): Promise<DeletePersonaVideosResult> {
		return this.#call("POST", "/personas/{id}/videos/bulk-delete", params, options);
	}

	/** Read a product page. Reads a product page for free and returns its name, price and brand, plus up to 3 photos for `POST /personas/{id}/shots`. Limited to 5 calls per minute. On `PRODUCT_NOT_READABLE`, upload the photos with `POST /personas/{id}/shots/photos` and write the fields yourself. */
	readPersonaShotProduct(params: ReadPersonaShotProductParams, options?: RequestOptions): Promise<ReadPersonaShotProductResult> {
		return this.#call("POST", "/personas/{id}/shots/product", params, options);
	}

	/** Upload a product photo. Uploads a product photo as `multipart/form-data`, JPEG, PNG, WebP or HEIC up to 10 MB. Pass the returned `id` in `product.photo_ids` of `POST /personas/{id}/shots` within 24 hours. */
	uploadPersonaShotPhoto(params: UploadPersonaShotPhotoParams, options?: RequestOptions): Promise<UploadPersonaShotPhotoResult> {
		return this.#call("POST", "/personas/{id}/shots/photos", params, options);
	}

	/** Create a persona photo. Places a saved persona in a ready `template` or a `scene` you write, optionally holding a product. Poll the returned photo every 5 seconds until `ready`. Send the price from `pricing.scene_photo_credits` of the catalog in `credits`, doubled with a `style`. It is charged even during free usage and refunded if it fails. */
	createPersonaShot(params: CreatePersonaShotParams, options?: RequestOptions): Promise<CreatePersonaShotResult> {
		return this.#call("POST", "/personas/{id}/shots", params, options);
	}

	/** List persona photos. Lists the photos made with this persona, newest first. */
	listPersonaShots(params: ListPersonaShotsParams, options?: RequestOptions): Promise<ListPersonaShotsResult> {
		return this.#call("GET", "/personas/{id}/shots", params, options);
	}

	/** Get a persona photo. Returns a persona photo. Poll it every 5 seconds while `status` is `processing`. */
	getPersonaShot(params: GetPersonaShotParams, options?: RequestOptions): Promise<GetPersonaShotResult> {
		return this.#call("GET", "/personas/{id}/shots/{shotId}", params, options);
	}

	/** List models. Lists every model you can call, of every kind, with its inputs and price in credits. Prices change, so read them here instead of hardcoding them. */
	listModels(params: ListModelsParams = {}, options?: RequestOptions): Promise<ListModelsResult> {
		return this.#call("GET", "/models", params, options);
	}

	/** List featured models. Lists a few strong models per kind, to offer when the user names none. */
	listFeaturedModels(params: ListFeaturedModelsParams = {}, options?: RequestOptions): Promise<ListFeaturedModelsResult> {
		return this.#call("GET", "/models/featured", params, options);
	}

	/** Get the webhook secret. Returns the secret that signs this key's generation webhooks. Compare the HMAC-SHA256 of `<t>.<raw body>` with `v1` of the `CutPro-Signature` header, and refuse a `t` older than 5 minutes. */
	getGenerationWebhookSecret(options?: RequestOptions): Promise<GetGenerationWebhookSecretResult> {
		return this.#call("GET", "/generations/webhook-secret", {}, options);
	}

	/** Upload an image. Uploads an image as `multipart/form-data` to the library. Pass the returned `id` in `image_ids` of `POST /generations`. */
	uploadGenerationImage(params: UploadGenerationImageParams, options?: RequestOptions): Promise<UploadGenerationImageResult> {
		return this.#call("POST", "/generations/images", params, options);
	}

	/** Delete an uploaded image. Deletes an image uploaded by `POST /generations/images` and frees its storage. Generations already made from it keep their result. */
	deleteGenerationImage(params: DeleteGenerationImageParams, options?: RequestOptions): Promise<DeleteGenerationImageResult> {
		return this.#call("DELETE", "/generations/images/{id}", params, options);
	}

	/** List media. Lists the images, videos and sounds in the workspace's library, newest first. Each `id` goes in `image_ids`, `audio_ids` or `video_id` of `POST /generations`. */
	listGenerationMedia(params: ListGenerationMediaParams = {}, options?: RequestOptions): Promise<ListGenerationMediaResult> {
		return this.#call("GET", "/generations/media", params, options);
	}

	/** Upload media. Saves an image, video or sound to the library, as a `file` up to 100 MB or a public `url`. Pass the returned `id` to `POST /generations`. Videos are taken as files only, never by link. */
	uploadGenerationMedia(params: UploadGenerationMediaParams = {}, options?: RequestOptions): Promise<UploadGenerationMediaResult> {
		return this.#call("POST", "/generations/media", params, options);
	}

	/** Delete media files. Deletes many library files at once, images of `POST /generations/images` included, and frees their storage. */
	deleteGenerationMediaFiles(params: DeleteGenerationMediaFilesParams, options?: RequestOptions): Promise<DeleteGenerationMediaFilesResult> {
		return this.#call("POST", "/generations/media/bulk-delete", params, options);
	}

	/** Delete media. Deletes a file of the library and frees its storage. Generations already made from it keep their result. */
	deleteGenerationMedia(params: DeleteGenerationMediaParams, options?: RequestOptions): Promise<DeleteGenerationMediaResult> {
		return this.#call("DELETE", "/generations/media/{id}", params, options);
	}

	/** Quote a generation. Returns the exact price of a `POST /generations` request, with the model, mode and resolution it resolves to. It is free. Send the total as `credits` when you create the generation. */
	quoteGeneration(params: QuoteGenerationParams = {}, options?: RequestOptions): Promise<QuoteGenerationResult> {
		return this.#call("POST", "/generations/quote", params, options);
	}

	/** Create a generation. Makes an image, video, voice, music, sound or 3D model with a model from `GET /models`, and charges its credits at once. A generation that fails is refunded. Send the price from `POST /generations/quote` as `credits`, after the user agreed to it: a different price answers `409 PRICE_CHANGED`. Then wait with `?wait=60`, a `webhook_url` or `GET /generations/{id}`. */
	createGeneration(params: CreateGenerationParams, options?: RequestOptions): Promise<CreateGenerationResult> {
		return this.#call("POST", "/generations", params, options, ["wait"]);
	}

	/** List generations. Lists the workspace's generations, newest first. */
	listGenerations(params: ListGenerationsParams = {}, options?: RequestOptions): Promise<ListGenerationsResult> {
		return this.#call("GET", "/generations", params, options);
	}

	/** Get a generation. Returns a generation. With `wait`, the answer is held until it ends or the seconds run out, so repeat it while `status` is `processing`. */
	getGeneration(params: GetGenerationParams, options?: RequestOptions): Promise<GetGenerationResult> {
		return this.#call("GET", "/generations/{id}", params, options);
	}

	/** Delete a generation. Deletes a generation and its file. One still `processing` cannot be deleted. */
	deleteGeneration(params: DeleteGenerationParams, options?: RequestOptions): Promise<DeleteGenerationResult> {
		return this.#call("DELETE", "/generations/{id}", params, options);
	}

	/** Create an edit. Returns the `edit_id` of a ready generated or persona video, to pass to `POST /posts` or `POST /renders`. The edit is made on the first call, and later calls return the same one. */
	openGenerationEdit(params: OpenGenerationEditParams, options?: RequestOptions): Promise<OpenGenerationEditResult> {
		return this.#call("POST", "/generations/{id}/edit", params, options);
	}

	/** Improve a prompt. Rewrites a short request into a detailed prompt suited to the chosen model, in the same language. It costs the model's `improve_credits`, refunded if it fails. */
	improveGenerationPrompt(params: ImproveGenerationPromptParams, options?: RequestOptions): Promise<ImproveGenerationPromptResult> {
		return this.#call("POST", "/generations/improve", params, options);
	}

	/** Rate a generation. Rates a generation up or down, or clears the rating with `null`. A `down` also cancels its scheduled posts. */
	rateGeneration(params: RateGenerationParams, options?: RequestOptions): Promise<RateGenerationResult> {
		return this.#call("POST", "/generations/{id}/feedback", params, options);
	}

	/** Request a refund. Asks the team to review a `ready` result and refund its credits. One request per generation, and not after it was downloaded or posted. Follow it in `refund_status`. */
	requestGenerationRefund(params: RequestGenerationRefundParams, options?: RequestOptions): Promise<RequestGenerationRefundResult> {
		return this.#call("POST", "/generations/{id}/refund", params, options);
	}

	/** Download a generation. Returns a link to the full-quality file of a `ready` generation, valid for 6 hours. After the download its credits can no longer be asked back, and one with a refund request answers `409`. */
	downloadGeneration(params: DownloadGenerationParams, options?: RequestOptions): Promise<DownloadGenerationResult> {
		return this.#call("GET", "/generations/{id}/download", params, options);
	}

	/** Delete generations. Deletes many generations and their files at once. One still `processing` comes back in `failed`. */
	deleteGenerations(params: DeleteGenerationsParams, options?: RequestOptions): Promise<DeleteGenerationsResult> {
		return this.#call("POST", "/generations/bulk-delete", params, options);
	}

	/** List webhooks. Lists the workspace's webhooks, newest first. */
	listWebhooks(params: ListWebhooksParams = {}, options?: RequestOptions): Promise<ListWebhooksResult> {
		return this.#call("GET", "/webhooks", params, options);
	}

	/** Create a webhook. Registers an address to receive the workspace's events, up to 10 per workspace. Each event is a `POST` signed in `CutPro-Signature`. Answer `2xx` within 10 seconds, or it repeats for about 24 hours. The answer brings the `secret` that checks the signature, shown only this once. */
	createWebhook(params: CreateWebhookParams, options?: RequestOptions): Promise<CreateWebhookResult> {
		return this.#call("POST", "/webhooks", params, options);
	}

	/** Delete webhooks. Deletes several webhooks at once. */
	bulkDeleteWebhooks(params: BulkDeleteWebhooksParams, options?: RequestOptions): Promise<BulkDeleteWebhooksResult> {
		return this.#call("POST", "/webhooks/bulk-delete", params, options);
	}

	/** Get a webhook. Returns a webhook. The secret appears only when it is created or rotated. */
	getWebhook(params: GetWebhookParams, options?: RequestOptions): Promise<GetWebhookResult> {
		return this.#call("GET", "/webhooks/{id}", params, options);
	}

	/** Update a webhook. Changes the address or events, pauses it, or turns it back on. The secret stays the same. */
	updateWebhook(params: UpdateWebhookParams, options?: RequestOptions): Promise<UpdateWebhookResult> {
		return this.#call("PATCH", "/webhooks/{id}", params, options);
	}

	/** Delete a webhook. Stops it at once, including repeats already scheduled. */
	deleteWebhook(params: DeleteWebhookParams, options?: RequestOptions): Promise<DeleteWebhookResult> {
		return this.#call("DELETE", "/webhooks/{id}", params, options);
	}

	/** Rotate the secret. Creates a new secret. For 24 hours each delivery is signed with both, so you can swap yours without losing an event. */
	rotateWebhookSecret(params: RotateWebhookSecretParams, options?: RequestOptions): Promise<RotateWebhookSecretResult> {
		return this.#call("POST", "/webhooks/{id}/rotate-secret", params, options);
	}

	/** Send a test event. Sends a `webhook.test` event right away and returns how your server answered. It works on a paused webhook and is not repeated. */
	testWebhook(params: TestWebhookParams, options?: RequestOptions): Promise<TestWebhookResult> {
		return this.#call("POST", "/webhooks/{id}/test", params, options);
	}

	/** List deliveries. Lists what was sent to a webhook, newest first, with the outcome of each. */
	listWebhookDeliveries(params: ListWebhookDeliveriesParams, options?: RequestOptions): Promise<ListWebhookDeliveriesResult> {
		return this.#call("GET", "/webhooks/{id}/deliveries", params, options);
	}

	/** Send deliveries again. Queues finished deliveries to be sent again, with the same body and `event_id` and a new round of repeats. */
	redeliverWebhookDeliveries(params: RedeliverWebhookDeliveriesParams, options?: RequestOptions): Promise<RedeliverWebhookDeliveriesResult> {
		return this.#call("POST", "/webhooks/{id}/deliveries/redeliver", params, options);
	}

	/** Get a delivery. Returns a delivery with the exact text that was sent. */
	getWebhookDelivery(params: GetWebhookDeliveryParams, options?: RequestOptions): Promise<GetWebhookDeliveryResult> {
		return this.#call("GET", "/webhooks/{id}/deliveries/{deliveryId}", params, options);
	}

	/** Create a chat completion. OpenAI-compatible chat completions for every chat model in `GET /models`, billed by the token. Streaming, tools, images and structured answers work where the model supports them. The balance must cover the most the call can cost, counting `max_tokens`. A plain answer reports its cost in `usage.credits`. */
	createChatCompletion(params: CreateChatCompletionParams, options?: RequestOptions): Promise<CreateChatCompletionResult> {
		return this.#call("POST", "/chat/completions", { ...params, stream: false }, options);
	}

	/** The same request as `createChatCompletion`, answered piece by piece as the model writes: `for await (const event of …)`. */
	streamChatCompletion(params: CreateChatCompletionParams, options?: RequestOptions): AsyncGenerator<StreamChatCompletionEvent, void, undefined> {
		return this.#stream("POST", "/chat/completions", { ...params, stream: true }, options);
	}

	/** Create embeddings. OpenAI-compatible embeddings for every embedding model in `GET /models`, billed by the token. `usage.credits` reports the cost. */
	createEmbeddings(params: CreateEmbeddingsParams, options?: RequestOptions): Promise<CreateEmbeddingsResult> {
		return this.#call("POST", "/embeddings", params, options);
	}
}
