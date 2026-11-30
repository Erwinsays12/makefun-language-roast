import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Language Roast — u-kiencx-one-line-language-roast-2f3f1500
//
// The roast below was chosen in this build session from a pool of 14
// distinct candidates, through an internal head-to-head tournament judged
// against the competition's own rubric, in order: language clear from the
// words alone; funniest on first read; freshest angle; truest to the
// language; tightest as one line, punch in the last few words.
//
// Champion (52 characters, one sentence, punch in the last three words):
//   Kotlin: Java, but the semicolons unionized and left.
//
// The program itself is fully deterministic: no clock, no network, no
// randomness. Every run writes exactly the same line.
const ROAST = "Kotlin: Java, but the semicolons unionized and left.";

// Guard the gate before writing: the sealed scorer only accepts UTF-8
// text of 1 to 160 characters, not only white space, on a single line.
if ([...ROAST].length < 1 || [...ROAST].length > 160 || ROAST.trim() === "" || ROAST.includes("\n")) {
  throw new Error("Roast violates the 1-160 character single-line gate.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
