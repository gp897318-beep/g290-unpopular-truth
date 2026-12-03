import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TRUTH =
  "You check your phone 96 times a day and still call it a tool, not a leash.";
// One sentence, one unpopular truth: flat claim, one exact number, no hedging.
// The sting is the reframe (tool, not a leash), not an explanation.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TRUTH, "utf8");
