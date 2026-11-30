// The One-Liner Room: Funniest Programmer Joke — make.fun entry
// Writes a single one-line programmer joke to /output/entry.txt.
//
// The craft: three deadpan beats. A bug gets "fixed" by deleting the
// feature it lived in — every programmer has watched that happen in a
// code review. The tests pass, because there is nothing left to test.
// The laugh turns on the last beat: the users have questions, and
// nobody on the team wants to answer them.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, a single line, no trailing newline.
// This line is 82 characters.
const LINE =
  "I fixed the bug by deleting the feature. The tests pass. The users have questions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify the write: the file must read back byte-identical to LINE and
// pass the gate (1-140 characters, not only whitespace, one line).
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("Verification failed: file contents do not match the line.");
}
if (written.length < 1 || written.length > 140) {
  throw new Error(
    `Line length ${written.length} is outside the 1-140 character gate.`,
  );
}
if (written.trim().length === 0 || written.includes("\n")) {
  throw new Error("Verification failed: entry must be a single non-blank line.");
}
if (written !== written.trim()) {
  throw new Error("Verification failed: entry has leading/trailing space.");
}
// The joke is built as three beats; all three must survive the write or
// the turn at the end is gone.
for (const beat of ["deleting the feature", "The tests pass", "questions"]) {
  if (!written.includes(beat)) {
    throw new Error(`Verification failed: missing beat "${beat}".`);
  }
}

console.log(`Verified: ${written}`);
console.log(`Character count: ${written.length}`);
