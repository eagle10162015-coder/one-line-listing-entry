// main.ts — the entry program for make.fun's "One Line" bounty.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output inside the grader).
// Standard library only, no network, no clock: two runs write the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one App Store description for a mobile app, per the sealed judge brief.
// Themed to the bounty (an app that writes your excuse when you're running late),
// benefit-first, concrete, scannable, fresh, and closing on the download.
const ENTRY_TEXT =
  "Oopssy writes the excuse you're too late to think of. Tell it you're running behind and it " +
  "hands back one clean, believable line for your boss — specific enough to land, short enough " +
  "to text. It remembers which alibis your boss has already bought and retires the tired ones, so " +
  "you're never caught out repeating yourself. Download Oopssy and stop sending weak excuses.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
}

main();
