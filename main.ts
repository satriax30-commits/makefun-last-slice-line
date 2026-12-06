import { mkdirSync, writeFileSync } from "node:fs";

// Fix-up revision (one mock-judge revision): opens with an explicit
// last-slice cue, crisp three-sentence pacing, keeps the 2 a.m. rejection,
// Dave, the 9-second stare, and the cold-spaghetti-standing-up punch.
// 138 characters, single line, no trailing newline.
// Deterministic: no clock, no randomness, no network, no input files.
const ENTRY =
  "Last slice in the box. I offered Dave my pepperoni at 2 a.m. He stared 9 seconds, shut it, and ate 3 spoons of cold spaghetti standing up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
