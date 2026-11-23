import { mkdirSync, writeFileSync } from "node:fs";

// One Line, Zero Use: The Useless Superpower Sprint — one original line
// naming a hilariously useless superpower.
// The joke: mind-reading that only works on your own mind, spoken aloud —
// the power is real and completely worthless. The payoff lands on the last
// two words: "out loud". Output: 56 characters, no trailing newline.
const LINE =
  "I can read minds — but only my own, and only out loud.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
