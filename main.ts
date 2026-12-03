// One-Line Office Joke Laugh-Off — entry program.
//
// Writes one original one-line office joke to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22, standard library only (node:fs, node:path).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told my manager I was drowning in deadlines, and he sent me a calendar invite titled 'Swimming Lessons'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate guards: 1-200 characters (counted in Unicode code points, so the
// gate's character count matches even for non-ASCII text), a single line,
// not whitespace-only.
const charCount = [...JOKE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`joke must be 1-200 characters, got ${charCount}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be whitespace-only");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");

// Verify what was actually written: re-read the file and confirm it is
// byte-for-byte the joke, with no trailing newline added.
const written = readFileSync(outFile, "utf8");
if (written !== JOKE) {
  throw new Error("verification failed: entry.txt does not match the joke");
}
if (written.endsWith("\n") || written.endsWith("\r")) {
  throw new Error("verification failed: entry.txt has a trailing newline");
}
