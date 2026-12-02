// The Most Honest Warning Label for Humans
// main.ts — writes a single warning label for the box of a human being
// to /output/entry.txt. One line of plain text, at most 25 words,
// funny and painfully accurate: the label is the whole submission.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Contents will say 'I'm fine' while visibly falling apart, then ask for advice and do the exact opposite.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space, and the label itself at most 25 words, one line.
// Refuse to write anything that would fail it, instead of shipping a bad entry.
const words = LABEL.split(/\s+/).filter(Boolean);
if (LABEL.length < 1 || LABEL.length > 180 || words.length > 25 || LABEL.includes("\n")) {
  throw new Error(
    `label fails the gate: ${LABEL.length} chars, ${words.length} words`,
  );
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");
}

main();
