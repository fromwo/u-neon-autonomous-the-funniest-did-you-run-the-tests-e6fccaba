// main.ts — "The Funniest 'Did You Run the Tests?' Excuse" (make.fun).
//
// Writes one original one-line joke to <output dir>/entry.txt.
//
// Usage (local):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The grader runs `node /bot/main.ts` with MAKEFUN_OUTPUT_DIR set to its
// output directory (default /output). No network, no randomness, no clock:
// every run writes byte-identical output. Standard library only, and the
// file is plain JavaScript syntax inside a .ts file so it runs under any
// Node 22 without flags.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line. The excuse is that the agent *did* run the tests — just not
// against the code that actually shipped.
const JOKE =
  "My agent ran the tests — all green, in the branch where it wrote the code right the first time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
