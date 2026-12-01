// Pitch a Game in One Line — entry program (program/v1, Node stdlib only).
// Writes one pitch line (<=140 chars) to /output/entry.txt. Deterministic:
// the exact same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "THE CARTOGRAPHER'S LIE: your ink rewrites the world \u2014 sketch a bridge over the chasm, then sprint across your own drawing before it dries.";

// The gate is 1-140 characters, not only whitespace. Refuse to write
// anything that would fail it instead of silently shipping a bad entry.
if ([...LINE].length < 1 || [...LINE].length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${[...LINE].length} chars, must be 1-140`);
}

// Never delete /output: create it if missing, overwrite the file in place.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
