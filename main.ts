import * as fs from "node:fs";
import * as path from "node:path";

// Phone Dies at 1%: one-line joke about a phone dying at 1% battery.
// Writes exactly one line (1-140 chars, UTF-8) to $MAKEFUN_OUTPUT_DIR/entry.txt.
const JOKE =
  "My phone died at 1% mid-text, so my last words ever were 'I love y' — and honestly, that's the most honest thing I've ever sent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JOKE + "\n", "utf8");

// Read back and verify the written file round-trips exactly.
const written = fs.readFileSync(outFile, "utf8");
if (written.trimEnd() !== JOKE) {
  throw new Error("entry.txt round-trip check failed");
}
if (written.length > 141) {
  throw new Error(`entry.txt too long: ${written.length} chars including newline`);
}
console.log(`Wrote ${JOKE.length}-char entry to ${outFile}`);
