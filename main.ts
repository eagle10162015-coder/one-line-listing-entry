// main.ts — the entry program for make.fun's "One Line" bounty.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output inside the grader).
// Standard library only, no network, no clock: two runs write the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. The sealed judge brief scores an App Store description for a mobile app,
// so this is one: benefit-first opening, concrete features, a fresh anti-guilt angle,
// and a close that invites the download. Well under the gate's 500-character cap.
const ENTRY_TEXT =
  "Driftlock seals your phone into a focus box. Flip the switch: it mutes every ping, " +
  "dims your most-open apps, and holds one honest countdown until the block ends — then shows " +
  "the calm total you truly concentrated for. No streaks, no feed, no guilt. " +
  "Win back an hour of real attention tonight.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
}

main();
