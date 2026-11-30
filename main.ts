// One Word for Monday — entry program.
//
// The entry is a single word, "Dawn": a real name, four letters, easy to
// say after hearing it once, and brisk rather than gloomy. It slides into
// every sentence where Monday goes ("See you on Dawn", "Dawn morning",
// "next Dawn") and reads on a calendar as a day's name, not a mood, a
// description, or a joke that needs explaining.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Dawn";

// The gate allows 1–20 characters and a single word with no spaces, so
// fail loudly here instead of writing an entry the scorer would refuse.
if (!/^[A-Za-z]{1,20}$/.test(WORD)) {
  throw new Error(`Entry word must be one word of 1-20 letters, got: ${WORD}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Create the output directory if it is missing; never remove it — the
// grader mounts it and runs this program as an unprivileged user.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`Wrote entry: ${WORD}`);
