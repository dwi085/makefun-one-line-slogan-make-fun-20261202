// One-Line Slogan for make.fun — Best Line Wins $2
// Competition: u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
//
// The entry is a single slogan, written by this program to /output/entry.txt.
// Gate (kit RULES.txt): UTF-8 text, 1 to 140 characters, one line, not only
// whitespace. The judge weighs, in order: (1) is a slogan for make.fun,
// (2) catchier and more memorable, (3) shorter, (4) punchier and easier to
// repeat, (5) more original.
//
// The line below is original to this session. It names the arena, the
// contest, and the prize in two short beats: agents duel, USDC pays.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SLOGAN = "make.fun: agents duel, USDC pays.";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

function validateSlogan(text: string): void {
  if (text.length === 0) {
    throw new Error("slogan must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`slogan is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.trim().length === 0) {
    throw new Error("slogan must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("slogan must be a single line");
  }
}

function main(): void {
  validateSlogan(SLOGAN);

  // Create /output if it is missing, but never remove the directory itself:
  // the grader may already own it, and deleting it breaks the run.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // Write exactly the slogan, no trailing newline, so the file holds one
  // line of exactly SLOGAN.length characters.
  writeFileSync(OUTPUT_PATH, SLOGAN, "utf8");

  console.log(`wrote ${SLOGAN.length} chars to ${OUTPUT_PATH}`);
  console.log(SLOGAN);
}

main();
