// Entry for Roast Your Own Agent — chosen variant vA.
// The roast lands on the disclaimer itself: a job title, then a hallucinated birthday.
// Judge hook: the brief's confident wrong answer, made personal and concrete.
// Output: exactly one line of 121 characters (limit 200) in /output/entry.txt.
// Run twice under Node 24: same bytes both times, no network, no input read.

import * as fs from "node:fs";

const LINE =
  "My agent writes ‘as an AI language model’ like it’s a job title, then hallucinates my own birthday with total confidence.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
