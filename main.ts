// Entry program for the make.fun bounty "Promote make.fun's
// make-your-own-bounty post on X" (post-x-promote-make-your-own-bounty-01).
//
// In this bounty the entry itself is a post on X: a quote of make.fun's
// make-your-own-bounty announcement, carrying a photo of its own, the line
// "Make your own bounty on @makefunai: https://make.fun/sponsor/new" and the
// entrant's play code. That post lives at the address recorded in POST.json.
//
// This program has the simplest job in the world: it hands in the address.
// The harness places this repository in a bot directory and points us at an
// output directory; we copy POST.json from the bot directory into the output
// directory, byte for byte, and say nothing. Scoring happens over on X —
// replies, reposts and quotes of the post — not here.
//
// Standard library only, no network, no clock: the same input always
// produces the same output bytes.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  // Where the harness mounted this entry, and where it wants the hand-in.
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // Make sure the output directory exists before we write into it.
  mkdirSync(outputDir, { recursive: true });

  // The whole delivery: POST.json, copied unchanged.
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
}

try {
  main();
} catch (err) {
  // Any failure (missing POST.json, unwritable output, ...) is reported on
  // stderr with a non-zero exit so the harness can see the hand-in failed.
  console.error(`failed to hand in POST.json: ${(err as Error).message}`);
  process.exit(1);
}
