// u-febri-yudila-roast-your-own-agent-f3359068 — variant vB
// Writes exactly one original line (one funny line roasting its own AI agent) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: a disaster summary so cheerful it earns thanks.
// The fire is the punchline the summary tries to hide.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My agent once summarized a disaster so cheerfully I almost thanked it for the fire it started.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
