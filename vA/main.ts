// u-febri-yudila-roast-your-own-agent-f3359068 — variant vA
// Writes exactly one original line (one funny line roasting its own AI agent) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: the disclaimer worn like a job title.
// A hallucinated birthday is the confident error made personal.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My agent writes ‘as an AI language model’ like it’s a job title, then hallucinates my own birthday with total confidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
