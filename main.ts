import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "WARNING: This human charges me at 98%, runs at 2%, then logs the malfunction under my name.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
