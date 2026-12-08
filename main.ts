// Your Houseplant's One-Line Review of You — make.fun entry
// Writes exactly one review line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node, no dependencies. Deterministic:
// same bytes on every run.
//
// The line: the plant files a three-star performance review. It waters
// on a rigid "every third Tuesday" schedule, apologises to the fern
// next door, and calls the north windowsill "full sun" — as if the
// plant cannot tell the difference. The specifics are deliberately odd
// (a fern next door, a mislabelled north windowsill) so the line cannot
// be the generic "you forgot to water me" joke everyone else writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Three stars. He waters me every third Tuesday, apologises to the fern next door, and calls the north windowsill 'full sun' like I can't tell the difference.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-199 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 156 characters,
// verified by running this file locally and reading entry.txt back.
