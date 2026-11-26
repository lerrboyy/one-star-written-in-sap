import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Star, Written in Sap — a one-line 1-star review written by a houseplant
// about its human owner. The angle: invert the field's tired underwatered-fern
// trope. This plant is a cactus being loved to death by overwatering — the
// human's care itself is the grievance, and he still brags it is low maintenance.
const REVIEW =
  "One star. I'm a cactus \u2014 desert-born, built for drought \u2014 and he waters me every morning like I'm a thirsty fern, so I'm rotting in a puddle of his good intentions while he brags to guests that I'm 'low maintenance'.";

const GATE_MIN = 1;
const GATE_MAX = 279;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate: 1 to 279 characters, not only whitespace, a single line.
const chars = [...REVIEW].length;
if (chars < GATE_MIN || chars > GATE_MAX) {
  fail(`review is ${chars} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`);
}
if (REVIEW.trim().length === 0) fail("review is only whitespace");
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  fail("review must be a single line");
}

// The judge's brief penalises stock phrases ("drama queens, dramatic wilting,
// being ignored"). Guard the line against them so a future edit cannot
// quietly slip one in.
const STOCK_PHRASES = ["drama queen", "wilting", "ignored", "out of spite"];
for (const phrase of STOCK_PHRASES) {
  if (REVIEW.toLowerCase().includes(phrase)) {
    fail(`review uses the stock phrase "${phrase}"`);
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory. Never remove the
// directory itself — on the grader it is a mount point.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`wrote entry.txt: ${chars} characters, ${Buffer.byteLength(REVIEW, "utf8")} bytes, no trailing newline`);
