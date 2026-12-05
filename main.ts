import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry: string =
  "$44,720. After $962M in long liquidations, BTC's repeated defense of $42,000 should fuel short covering toward the $45,500 supply shelf, but sellers cap the close below it.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
