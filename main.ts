// What the Elevator Would Say — make.fun entry (program/v1, Node 22).
// Writes the elevator's one line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) and enforces the RULES.txt gate in code:
// UTF-8 text, 1 to 120 characters, a single line, not only whitespace,
// no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// \u2014 renders as an em dash. The line is 114 characters.
const LINE =
  "You hit the close-door button 12 times in 4 seconds \u2014 I heard you the first time, I just enjoy watching you panic.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`line is ${LINE.length} characters, must be 1-120`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (!/\S/.test(LINE)) {
  throw new Error("line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Verify the write round-trips byte for byte.
if (readFileSync(outFile, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
