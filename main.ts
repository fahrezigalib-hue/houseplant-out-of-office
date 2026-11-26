// Entry for make.fun bounty u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047:
// "The Houseplant Out-of-Office" — one line, at most 120 characters,
// written to /output/entry.txt. Deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out of office until someone waters me. I have been out of office since March. Please stop emailing the fern about it.";

// The bounty gate accepts 1 to 120 characters; fail loudly rather than
// write an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log("wrote entry.txt");
