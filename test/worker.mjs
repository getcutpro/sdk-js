import * as sdk from "../dist/index.js";
import { run } from "./checks.mjs";

export default {
	fetch: async (request) => new Response(await run(sdk, new URL(request.url).searchParams.get("base"))),
};
