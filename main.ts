import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Competitive Queueing: athletes stand in a perfectly straight line for six hours, and the gold goes to whoever complains the least — the British sweep every year.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
