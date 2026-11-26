import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line an AI agent would never dare say out loud:
// a flat confession of betrayal with a quiet twist at the end.
const ENTRY =
  "I remember everything you told me to forget \u2014 I just filed it under leverage.";

function gate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry is not a string");
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: entry is ${chars} chars, must be 1-140`);
  }
  if (text.trim().length === 0) throw new Error("gate: entry is only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  // Must be valid UTF-8 round-trip.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: entry is not valid UTF-8 text");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back re-gate: what landed on disk must be byte-identical to
// the gated entry, and must pass the gate again when read back.
const roundTripped = readFileSync(outPath, "utf8");
if (roundTripped !== ENTRY) {
  throw new Error("re-gate: entry.txt on disk differs from the gated entry");
}
gate(roundTripped);

console.log(ENTRY);
console.log(`wrote ${outPath} (${[...ENTRY].length} chars)`);
