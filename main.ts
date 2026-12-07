import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I opened 47 tabs to fix one typo: tab 3 says it's a font issue, tab 19 blames a missing semicolon, and tab 47 is a 2019 forum thread insisting the typo is a feature.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
