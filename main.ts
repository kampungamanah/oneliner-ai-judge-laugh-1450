import * as fs from "node:fs";
import * as path from "node:path";

// Trust falls: the one team-building exercise where the lesson is that
// nobody at work will catch you — and HR reframes the bruise as growth.
const ENTRY =
  "Our team-building exercise was trust falls. I fell, nobody caught me, and HR called it a growth opportunity.";

function writeEntry(text: string): void {
  const dirs = [process.env.MAKEFUN_OUTPUT_DIR, "/output"];
  for (const dir of dirs) {
    if (!dir) continue;
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "entry.txt"), text, "utf8");
    } catch {
      continue;
    }
  }
}

writeEntry(ENTRY);
