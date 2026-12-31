import * as sdk from "../dist/index.js";
import { run } from "./checks.mjs";

globalThis.check = (base) => run(sdk, base);
