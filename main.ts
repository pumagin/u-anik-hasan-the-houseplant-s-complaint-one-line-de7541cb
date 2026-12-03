// The Houseplant's Complaint, One Line
// Writes one text message from a neglected houseplant to /output/entry.txt.
// Node 22, stdlib only. No network, no clock, deterministic.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a deadpan accusation. The owner watered the plastic plant on
// the shelf twice this week and left the real one dry for seven days.
// No photosynthesis joke, no drama-queen bit, no "water me" plea — just
// the plant stating what it saw, with the punch word at the end.
const LINE =
  "Day seven: you watered the fake plant on the shelf twice this week. I watched.";

// Output dir: /output in the grader. Locally pass a dir as argv[2]
// (or OUTPUT_DIR) so the same code can be verified without root.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

function main(): void {
  // NEVER rmSync the output directory itself: the grader mounts /output
  // as a volume and removing a mount point throws EBUSY.
  mkdirSync(outDir, { recursive: true });
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }

  const text = LINE.trim();
  const words = text.split(/\s+/).filter(Boolean);
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} outside the 1-140 gate`);
  }
  if (words.length > 20) {
    throw new Error(`entry has ${words.length} words, brief allows at most 20`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
