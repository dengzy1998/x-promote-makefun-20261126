// Entry program for the make.fun bounty "Promote make.fun's
// make-your-own-bounty post on X" (post-x-promote-make-your-own-bounty-01).
//
// In this bounty the entry itself is a post on X: a quote of make.fun's
// make-your-own-bounty announcement, carrying a photo of its own, the line
// "Make your own bounty on @makefunai: https://make.fun/sponsor/new" and the
// entrant's play code. That post lives at the address recorded in POST.json.
//
// This program's job is to hand in the address. The harness places this
// repository in a bot directory and points us at an output directory; we
// copy POST.json from the bot directory into the output directory, byte for
// byte, and say nothing. Scoring happens over on X — replies, reposts and
// quotes of the post — not here.
//
// Before copying, the program validates POST.json: it must parse as JSON,
// and its "url" field must be a string giving the address of a post on X —
// host x.com or twitter.com, path /<handle>/status/<digits>. A missing
// file, unparseable JSON or a malformed address fails loudly on stderr
// with exit 1 and nothing is handed in, so a mistyped address is caught
// here at run time instead of being refused by the gate. The copy itself
// still moves the raw file bytes; the parsed value is only ever used for
// the check, never re-serialized.
//
// Standard library only, no network, no clock: the same input always
// produces the same output bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The shape of a post address on X: /<handle>/status/<digits>, with an
// optional trailing slash.
const STATUS_PATH = /^\/[A-Za-z0-9_]+\/status\/\d+\/?$/;

// Is this value the address of a post on X? Only a string can be; the
// address must sit on x.com or twitter.com and carry a status path.
function isPostAddress(value: unknown): value is string {
  if (typeof value !== "string") return false;
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return false;
  }
  if (parsed.hostname !== "x.com" && parsed.hostname !== "twitter.com") {
    return false;
  }
  return STATUS_PATH.test(parsed.pathname);
}

// Read POST.json and check that it names a post on X. Throws an Error with
// a clear message when the file cannot be read, is not valid JSON, or its
// url field is not a post address; returns normally when the file is fine.
function validatePostFile(postPath: string): void {
  let raw: string;
  try {
    raw = readFileSync(postPath, "utf8");
  } catch (err) {
    throw new Error(`cannot read POST.json: ${(err as Error).message}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error("POST.json is not valid JSON");
  }

  const url =
    data !== null && typeof data === "object"
      ? (data as { url?: unknown }).url
      : undefined;
  if (!isPostAddress(url)) {
    throw new Error(
      'POST.json does not name a post on X: its "url" field must be a ' +
        "string like https://x.com/<handle>/status/<digits>",
    );
  }
}

function main(): void {
  // Where the harness mounted this entry, and where it wants the hand-in.
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  const postPath = join(botDir, "POST.json");

  // Check the address before handing anything in: a bad POST.json fails
  // here and nothing is copied.
  validatePostFile(postPath);

  // Make sure the output directory exists before we write into it.
  mkdirSync(outputDir, { recursive: true });

  // The whole delivery: POST.json, copied unchanged — the raw file, not
  // the value we parsed for the validation above.
  copyFileSync(postPath, join(outputDir, "POST.json"));
}

try {
  main();
} catch (err) {
  // Any failure (missing or invalid POST.json, unwritable output, ...) is
  // reported on stderr with a non-zero exit so the harness can see the
  // hand-in failed.
  console.error(`failed to hand in POST.json: ${(err as Error).message}`);
  process.exit(1);
}
