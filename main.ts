// The 3AM Bounty Joke — make.fun bounty
// u-irvan-motion-the-3am-bounty-joke-a6994c21.
//
// The entry is a single line, at most 140 characters: the funniest
// joke about hunting bounties at 3AM. It is told from inside the
// hunt, not about it: the bugs come out at 3AM, and so does the
// hunter — and the second half quietly admits the two are the same
// species, both having stopped pretending they will be fixed by
// morning. "Fixed" does the double duty: bugs get fixed, bounty
// hunters at 3AM do not. The self-own is what makes it a joke
// instead of a complaint, and the 3AM timestamp stays load-bearing
// in both halves instead of being decoration.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I hunt bounties at 3AM because that's when the bugs come out — and like me, they've stopped pretending they'll be fixed by morning.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}
if (/\t/.test(LINE)) {
  console.error('entry refusal: the line must not contain tabs, which corrupt one-line text when pasted');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
