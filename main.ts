// One line for make.fun's "Make the AI Judge Laugh" bounty ($2, office life).
//
// The joke, in one sentence: a trust-fall exercise where the team lets you
// hit the floor, and HR's spin turns the whole thing into a "growth
// opportunity". Nobody caught the fall; everybody caught the memo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our team-building exercise was trust falls. I fell, nobody caught me, and HR called it a growth opportunity.";

const OUTPUT_FILE = "entry.txt";

function resolveOutputDirs(): string[] {
  // Prefer the harness-provided directory, but always keep /output as the
  // fallback so the line lands somewhere checkable either way.
  const dirs = ["/output"];
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured !== "/output") {
    dirs.unshift(configured);
  }
  return dirs;
}

function saveLine(line: string): void {
  for (const dir of resolveOutputDirs()) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, OUTPUT_FILE), line, "utf8");
    } catch {
      // A directory we cannot write to is not fatal; try the next one.
    }
  }
}

saveLine(JOKE);
