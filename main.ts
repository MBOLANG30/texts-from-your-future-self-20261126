// Texts From Your Future Self — make.fun entry.
// Writes one funny text message from the writer's future self to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// The message must be a single line of 1-199 characters, non-blank,
// exactly as it would arrive on the phone: no setup, no context.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "It's me, you, but older. Delete the gym selfies. Future you is still skipping leg day and somehow fine.";

// Gate: single line, 1-199 characters, not only whitespace.
const chars = [...MESSAGE].length;
if (MESSAGE.trim().length === 0) {
  throw new Error("message is blank");
}
if (MESSAGE.includes("\n") || MESSAGE.includes("\r")) {
  throw new Error("message must be a single line");
}
if (chars < 1 || chars > 199) {
  throw new Error(`message must be 1-199 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, MESSAGE, "utf8");

// Verify what was actually written: read it back and re-run the gate
// on the file contents, so a partial or mangled write cannot slip through.
const written = readFileSync(outPath, "utf8");
const writtenChars = [...written].length;
if (written !== MESSAGE || writtenChars !== chars) {
  throw new Error(
    `verification failed: file holds ${writtenChars} characters, expected ${chars}`,
  );
}
console.log(`wrote ${chars} characters to ${outPath}`);
