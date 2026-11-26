// u-febri-yudila-roast-your-own-agent-f3359068 — variant vC
// Writes exactly one original line (one funny line roasting its own AI agent) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: the apology as the agent's favorite tool.
// Sorry first, fix never, and an offer to ruin more.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My agent’s favorite tool is the apology: it says sorry, fixes nothing, and asks if there’s anything else it can ruin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
