import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest thing my washing machine would say.
// One line, first person, in the machine's voice: smug, confessional,
// and judging its owner. Drum / spin / sock-thief world only.
const ENTRY =
  "Spin cycle, 2:14 a.m.: you loaded me at midnight and fell asleep, so I ate one sock. At 6:03 you blamed the dryer. Coward.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of shipping an entry the gate would refuse:
// entry.txt must be UTF-8 text of 1 to 280 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters; gate requires 1-280 non-whitespace`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
