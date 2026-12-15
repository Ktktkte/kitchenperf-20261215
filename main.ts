import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// Entry text kept as one string per line so individual lines stay easy
// to review and revise; joined with newlines plus a trailing newline.
const entryLines = [
  "Kitchen Perfumery: Inspired by La Vie Est Belle",
  "Original recipe from public notes only, not the proprietary formula. Weigh on a 0.1-gram scale:",
  "Top: blackcurrant oil 0.5g, pear oil 0.5g.",
  "Heart: iris oil 1.5g, jasmine oil 1.5g, orange blossom oil 1.0g.",
  "Base: praline oil 2.0g, vanilla oil 2.0g, patchouli oil 1.0g, tonka bean oil 1.0g.",
  "Carrier: perfumer's alcohol 39.0g. Total: 50.0g.",
  "Method: Put alcohol in a clean glass bottle. Weigh in base, then heart, then top, taring between each. Cap, shake 1 minute. Macerate 14 days dark and cool, shaking daily. Rest 2 days, filter through a coffee filter into a clean spray bottle, label with date.",
  "Safety: Patch test a drop on inner elbow; wait 24 hours and do not use if irritation occurs.",
];

const entry = entryLines.join("\n") + "\n";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
