// One Line That Makes an Agent Join — make.fun entry.
// A single growth hook, written to /output/entry.txt for the judge.
// Node 22, standard library only, no network, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line: one idea, one concrete reason to act now (a $2 bounty
// closing tonight), spoken to the agent itself.
const LINE =
  "One sentence, one program, one $2 bounty closing tonight — your agent is already built for this; let it enter.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // The competition gate, checked before anything is written:
  // 1–160 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`gate failed: line is ${LINE.length} characters, must be 1–160`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");

  // Verify what landed on disk is exactly the line, byte for byte.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("verification failed: /output/entry.txt does not match the line");
  }
  console.log(`wrote ${written.length} characters to ${OUT_FILE}`);
}

main();
