#!/usr/bin/env node
import { execFile } from "node:child_process";
import { openAsBlob, readFileSync } from "node:fs";
import { chmod, mkdir, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { parseArgs, promisify, type ParseArgsConfig } from "node:util";
import { COMMANDS, type Command, type Field } from "./commands.js";
import { CutPro, CutProError, type CreateVideoUploadResult, type StreamChatCompletionEvent } from "./index.js";

const VERSION = "0.5.0";
const KEYS_URL = "https://cut.pro/studio/me/api-keys";
const KEY_FILE = join(process.env.XDG_CONFIG_HOME || join(homedir(), ".config"), "cutpro", "key");
const PARALLEL_PARTS = 4;
const PART_ATTEMPTS = 4;

type Options = NonNullable<ParseArgsConfig["options"]>;
type Values = Record<string, string | boolean | (string | boolean)[] | undefined>;

class UsageError extends Error {}

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replaceAll("_", "-");
const commandName = (command: Command) => kebab(command.id);

const COMMON: Options = { workspace: { type: "string" }, help: { type: "boolean", short: "h" } };

const SHORTCUTS: Record<string, { usage: string; title: string; options: Options; run: (values: Values, positionals: string[]) => Promise<void> }> = {
	login: { usage: "login", title: `Save your API key, from ${KEYS_URL}`, options: {}, run: login },
	logout: { usage: "logout", title: "Forget the saved API key", options: {}, run: async () => rm(KEY_FILE, { force: true }) },
	upload: {
		usage: "upload <file> [--destination clipper|editor]",
		title: "Upload a video of any size, ready to clip or, with `--destination editor`, to post as is",
		options: { destination: { type: "string" }, duration: { type: "string" }, width: { type: "string" }, height: { type: "string" } },
		run: upload,
	},
	generate: {
		usage: 'generate "<prompt>" [--model <id>] [--output <file>] [--credits <most to spend>]',
		title: "Generate an image, video or voice, wait for it and download it. Takes the options of `create-generation`",
		options: { output: { type: "string", short: "o" }, ...optionsOf(find("createGeneration")) },
		run: generate,
	},
	chat: {
		usage: 'chat "<message>" --model <id>',
		title: "Ask a chat model and print the answer as it comes",
		options: { model: { type: "string" }, system: { type: "string" } },
		run: chat,
	},
};

function find(id: string): Command {
	const command = COMMANDS.find((candidate) => candidate.id === id);
	if (!command) throw new Error(`${id} is not in the contract`);
	return command;
}

function optionsOf(command: Command): Options {
	const options: Options = {};
	for (const field of [...command.inPath, ...command.fields]) {
		const type = field.kind === "boolean" ? "boolean" : "string";
		for (const name of new Set([kebab(field.name), field.name])) options[name] = { type, multiple: field.list === true };
		if (type === "boolean") options[`no-${kebab(field.name)}`] = { type };
	}
	return options;
}

function readText(source: string): string {
	return readFileSync(source === "-" ? 0 : source, "utf8");
}

async function valueOf(field: Field, raw: string | boolean): Promise<unknown> {
	if (typeof raw === "boolean") return raw;
	if (field.kind === "number") {
		if (raw.trim() === "" || Number.isNaN(Number(raw))) throw new UsageError(`--${kebab(field.name)} takes a number, not "${raw}"`);
		return Number(raw);
	}
	if (field.kind === "file") return fileOf(raw);
	if (field.kind === "json" && /^\s*[[{]/.test(raw)) {
		try {
			return JSON.parse(raw);
		} catch {
			throw new UsageError(`--${kebab(field.name)} takes JSON, and this is not valid`);
		}
	}
	return raw;
}

async function paramsOf(command: Command, values: Values, positionals: string[]): Promise<Record<string, unknown>> {
	const params: Record<string, unknown> = {};
	if (typeof values.data === "string") {
		const text = values.data.startsWith("@") ? readText(values.data.slice(1)) : values.data === "-" ? readText("-") : values.data;
		try {
			Object.assign(params, JSON.parse(text));
		} catch {
			throw new UsageError("--data takes a JSON object, @file or - for the standard input");
		}
	}
	for (const field of [...command.inPath, ...command.fields]) {
		const raw = values[field.name] ?? values[kebab(field.name)] ?? (values[`no-${kebab(field.name)}`] ? false : undefined);
		if (raw === undefined) continue;
		params[field.name] = Array.isArray(raw) ? await Promise.all(raw.map((item) => valueOf(field, item))) : await valueOf(field, raw);
	}
	for (const field of command.inPath) if (params[field.name] === undefined) params[field.name] = positionals.shift();
	if (positionals.length > 0) throw new UsageError(`Unexpected "${positionals[0]}"`);
	const missing = [...command.inPath, ...command.fields].filter((field) => field.required && params[field.name] === undefined);
	if (missing.length > 0)
		throw new UsageError(`Missing ${missing.map((field) => (command.inPath.includes(field) ? `<${kebab(field.name)}>` : `--${kebab(field.name)}`)).join(", ")}`);
	return params;
}

function savedKey(): string | undefined {
	try {
		return readFileSync(KEY_FILE, "utf8").trim() || undefined;
	} catch {
		return undefined;
	}
}

function clientOf(values: Values, apiKey = process.env.CUTPRO_API_KEY || savedKey()): CutPro {
	if (!apiKey) throw new UsageError(`No API key. Run \`cutpro login\` or set CUTPRO_API_KEY. Create one at ${KEYS_URL}`);
	return new CutPro({
		apiKey,
		workspaceId: typeof values.workspace === "string" ? values.workspace : process.env.CUTPRO_WORKSPACE_ID,
		baseURL: process.env.CUTPRO_BASE_URL,
		headers: { "User-Agent": `cutpro-cli/${VERSION}` },
	});
}

// A model's answer could carry escape codes that rewrite the terminal.
const printable = (text: string) => (process.stdout.isTTY ? text.replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]/g, "") : text);

function print(result: unknown) {
	if (result === undefined) return;
	process.stdout.write(typeof result === "string" ? printable(result) : `${JSON.stringify(result, null, 2)}\n`);
}

async function printAnswer(events: AsyncIterable<StreamChatCompletionEvent>) {
	for await (const event of events) process.stdout.write(printable(event.choices[0]?.delta.content ?? ""));
	process.stdout.write("\n");
}

async function login() {
	const terminal = process.stdin.isTTY === true;
	if (terminal) process.stderr.write(`Create a key at ${KEYS_URL} and paste it here (it stays hidden): `);
	const hidden = new Writable({ write: (_chunk, _encoding, done) => done() });
	const prompt = createInterface({ input: process.stdin, output: hidden, terminal });
	const { value } = await prompt[Symbol.asyncIterator]().next();
	prompt.close();
	const key = String(value ?? "").trim();
	if (terminal) process.stderr.write("\n");
	if (!key) throw new UsageError("No key was given");
	await clientOf({}, key).api.listWorkspaces();
	await mkdir(dirname(KEY_FILE), { recursive: true, mode: 0o700 });
	await writeFile(KEY_FILE, `${key}\n`, { mode: 0o600 });
	// `mode` only counts for a new file.
	await chmod(KEY_FILE, 0o600);
	process.stderr.write(`Key saved in ${KEY_FILE}\n`);
}

async function fileOf(path: string): Promise<File> {
	// Read from the disk as it is sent.
	const blob = await openAsBlob(path).catch(() => {
		throw new UsageError(`Could not read ${path}`);
	});
	return new File([blob], basename(path));
}

async function probe(path: string) {
	const { stdout } = await promisify(execFile)("ffprobe", [
		"-v",
		"error",
		"-select_streams",
		"v:0",
		"-show_entries",
		"stream=width,height:stream_side_data=rotation:format=duration",
		"-of",
		"json",
		path,
	]).catch(() => {
		throw new UsageError("Install ffmpeg, so the length and size of the video can be read, or pass --duration, --width and --height");
	});
	const { streams, format }: { streams?: { width: number; height: number; side_data_list?: { rotation?: number }[] }[]; format?: { duration?: string } } = JSON.parse(stdout);
	const [video] = streams ?? [];
	if (!video || !format?.duration) throw new UsageError(`${path} is not a video`);
	const sideways = video.side_data_list?.some((data) => Math.abs(data.rotation ?? 0) % 180 === 90);
	return { duration: Number(format.duration), width: sideways ? video.height : video.width, height: sideways ? video.width : video.height };
}

async function put(url: string, part: Blob, type: string): Promise<string> {
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, { method: "PUT", body: part, headers: { "Content-Type": type } }).catch((error: unknown) => {
			if (attempt === PART_ATTEMPTS) throw error;
		});
		await response?.body?.cancel();
		if (response?.ok) return response.headers.get("etag") ?? "";
		if (response && (attempt === PART_ATTEMPTS || (response.status < 500 && response.status !== 429 && response.status !== 408)))
			throw new CutProError("UPLOAD_FAILED", response.status);
		await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
	}
}

async function putParts(file: File, target: Extract<CreateVideoUploadResult, { mode: "multipart" }>, type: string) {
	const parts: { part_number: number; etag: string }[] = [];
	const waiting = target.part_urls.entries();
	const worker = async () => {
		for (const [index, url] of waiting) {
			const etag = await put(url, file.slice(index * target.part_size, (index + 1) * target.part_size), type);
			parts.push({ part_number: index + 1, etag });
			if (process.stderr.isTTY) process.stderr.write(`\rUploaded ${parts.length} of ${target.part_urls.length} parts`);
		}
	};
	await Promise.all(Array.from({ length: PARALLEL_PARTS }, worker));
	if (process.stderr.isTTY) process.stderr.write("\n");
	return parts.sort((one, other) => one.part_number - other.part_number);
}

async function upload(values: Values, positionals: string[]) {
	const [path] = positionals;
	if (!path) throw new UsageError("Missing <file>");
	const { destination } = values;
	if (destination !== undefined && destination !== "clipper" && destination !== "editor") throw new UsageError("--destination is clipper or editor");
	const file = await fileOf(path);
	const given = { duration: Number(values.duration), width: Number(values.width), height: Number(values.height) };
	const size = given.duration && given.width && given.height ? given : await probe(path);
	const { api } = clientOf(values);
	const type = "video/mp4";
	const target = await api.createVideoUpload({ file_name: file.name, file_size: file.size, content_type: type, destination });
	if (target.mode === "single") await put(target.upload_url, file, type);
	else {
		const { video_id, upload_id } = target;
		try {
			await api.completeVideoMultipartUpload({ video_id, upload_id, destination, parts: await putParts(file, target, type) });
		} catch (error) {
			// Parts left behind keep using the storage.
			await api.abortVideoMultipartUpload({ video_id, upload_id, destination }).catch(() => {});
			throw error;
		}
	}
	print(await api.completeVideoUpload({ video_id: target.video_id, file_name: file.name, destination, ...size }));
}

async function generate(values: Values, positionals: string[]) {
	const command = find("createGeneration");
	const { output, credits: most, ...rest } = values;
	const params = await paramsOf(
		{ ...command, fields: command.fields.map((field) => ({ ...field, required: false })) },
		{ ...rest, prompt: rest.prompt ?? positionals.shift() },
		positionals,
	);
	const client = clientOf(values);
	const { idempotency_key: idempotencyKey, wait: _wait, ...request } = params;
	const { credits } = await client.generations.quote(request);
	if (most !== undefined && !(credits <= Number(most))) throw new CutProError("PRICE_ABOVE_LIMIT", 0, { credits });
	process.stderr.write(`Generating for ${credits} credits\n`);
	const generation = await client.generations.generate({ ...request, credits }, { idempotencyKey: typeof idempotencyKey === "string" ? idempotencyKey : undefined });
	if (typeof output !== "string") return print(generation);
	const { url } = await client.generations.download(generation.id);
	await save(url, output);
	print({ id: generation.id, credits_charged: generation.credits_charged, file: output });
}

async function save(url: string, path: string) {
	const response = await fetch(url);
	if (!response.ok || !response.body) throw new CutProError("DOWNLOAD_FAILED", response.status);
	const partial = `${path}.${process.pid}.part`;
	try {
		await writeFile(partial, response.body);
		await rename(partial, path);
	} finally {
		await rm(partial, { force: true });
	}
}

async function chat(values: Values, positionals: string[]) {
	const { model, system } = values;
	const [message] = positionals;
	if (typeof model !== "string" || !message) throw new UsageError('Usage: cutpro chat "<message>" --model <id>. List them with `cutpro list-models --endpoint chat_completions`');
	const messages = [...(typeof system === "string" ? [{ role: "system", content: system }] : []), { role: "user", content: message === "-" ? readText("-") : message }];
	await printAnswer(clientOf(values).api.streamChatCompletion({ model, messages }));
}

const column = (rows: [string, string][]) => {
	const width = Math.min(34, Math.max(...rows.map(([name]) => name.length)));
	return rows.map(([name, text]) => `  ${name.padEnd(width)}  ${text}`).join("\n");
};

function overview(): string {
	const tags = [...new Set(COMMANDS.map((command) => command.tag))];
	return `Cut.Pro from the terminal. Every route of the API is a command, and answers are JSON.

Usage: cutpro <command> [options]

Start here
${column(Object.entries(SHORTCUTS).map(([name, shortcut]) => [name, shortcut.title]))}

${tags.map((tag) => `${tag}\n${column(COMMANDS.filter((command) => command.tag === tag).map((command) => [commandName(command), command.title]))}`).join("\n\n")}

Options of every command
${column([
	["--data <json>", "The fields as JSON, @file or - for the standard input"],
	["--workspace <id>", "Only for a key that reaches more than one workspace"],
	["--help", "What a command does and takes"],
])}

Reference: https://cut.pro/docs/reference
`;
}

function helpOf(command: Command): string {
	const row = (field: Field): [string, string] => {
		const value = field.kind === "boolean" ? "" : field.kind === "text" ? " <text>" : ` <${field.kind}>`;
		const notes = [
			field.required ? "Required." : "",
			field.description ?? "",
			field.values ? `One of: ${field.values.join(", ")}.` : "",
			field.list ? "Repeat it for more than one." : "",
			field.example ? `Such as '${field.example}'` : "",
		];
		return [command.inPath.includes(field) ? `<${kebab(field.name)}>` : `--${kebab(field.name)}${value}`, notes.filter(Boolean).join(" ")];
	};
	const fields = [...command.inPath, ...command.fields.toSorted((one, other) => Number(other.required ?? false) - Number(one.required ?? false))];
	const usage = ["cutpro", commandName(command), ...command.inPath.map((field) => `<${kebab(field.name)}>`), ...(command.fields.length > 0 ? ["[options]"] : [])].join(" ");
	return `${command.title}

Usage: ${usage}
${command.description ? `\n${command.description}\n` : ""}${fields.length > 0 ? `\n${column(fields.map(row))}\n` : ""}${command.open ? "\nAny other field goes in --data.\n" : ""}`;
}

async function main(args: string[]) {
	const [name = "help", ...rest] = args;
	if (name === "help" || name === "--help" || name === "-h") return process.stdout.write(overview());
	if (name === "--version" || name === "-v") return process.stdout.write(`${VERSION}\n`);

	const shortcut = Object.hasOwn(SHORTCUTS, name) ? SHORTCUTS[name] : undefined;
	const command = COMMANDS.find((candidate) => commandName(candidate) === name || candidate.id === name);
	if (!shortcut && !command) throw new UsageError(`There is no command "${name}". Run \`cutpro help\` for the list`);

	const options = { ...(command ? { data: { type: "string" as const }, ...optionsOf(command) } : {}), ...shortcut?.options, ...COMMON };
	let parsed: { values: Values; positionals: string[] };
	try {
		parsed = parseArgs({ args: rest, options, allowPositionals: true });
	} catch (error) {
		throw new UsageError(error instanceof Error ? error.message : `Could not read the options. Run \`cutpro ${name} --help\``);
	}
	const { values, positionals } = parsed;
	if (shortcut) {
		if (values.help) return process.stdout.write(`${shortcut.title}\n\nUsage: cutpro ${shortcut.usage}\n`);
		return shortcut.run(values, positionals);
	}
	if (!command) return;
	if (values.help) return process.stdout.write(helpOf(command));
	const params = await paramsOf(command, values, positionals);
	print(await clientOf(values).call(command.method, command.path, params, {}, command.inQuery));
}

// A reader such as `head` that leaves early is not an error.
process.stdout.on("error", (error: NodeJS.ErrnoException) => process.exit(error.code === "EPIPE" ? 0 : 1));

try {
	await main(process.argv.slice(2));
} catch (error) {
	const usage = error instanceof UsageError;
	if (usage) process.stderr.write(`${error.message}\n`);
	else if (error instanceof CutProError)
		process.stderr.write(`${JSON.stringify({ code: error.code, ...(error.status ? { status: error.status } : {}), ...(error.extra ? { extra: error.extra } : {}) })}\n`);
	else process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
	process.exitCode = usage ? 2 : 1;
}
