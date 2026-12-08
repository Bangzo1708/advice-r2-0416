// One Line, Anyone: Advice for a Fresh Start
// Three candidates were drafted for this entry:
// 1. Pay one bill, cook one meal, call one kind friend today; a
//    fresh start is three small proofs, not a new life.
// 2. You needn't rebuild everything today: make the bed, send one
//    honest text, walk ten minutes - beginning counts.
// 3. Start smaller than your shame says: one drawer cleared, one
//    application sent, one early night; momentum is mercy.
// Candidate 1 won: three concrete same-day acts (1 + 1 + 1) closed by
// a verdict, warm and repeatable, with no worn journey/chapter phrasing.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Pay one bill, cook one meal, call one kind friend today; a fresh start is three small proofs, not a new life.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

try {
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}
