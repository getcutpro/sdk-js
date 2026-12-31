import * as sdk from "../dist/index.js";
import { run } from "./checks.mjs";

console.log(await run(sdk, process.argv[2]));
process.exit(0);
