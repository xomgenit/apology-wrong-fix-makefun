import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apologyLine =
  "Sorry — I was certain I'd fixed the flickering screen; I had, by making it permanently black, so it never flickers again.";

if (apologyLine.length < 1 || apologyLine.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}
if (apologyLine.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), apologyLine, "utf8");
