// ECHO HARVEST — one-line game pitch for make.fun
// "Pitch a Game in One Line" (u-shino-pitch-a-game-in-one-line-a0014c57)
//
// The program writes exactly one line — the pitch — to /output/entry.txt.
// The pitch names the game, shows its hook, and paints one concrete moment
// of play: farming sound instead of crops. No network, no input files, no
// randomness: the output is fully deterministic.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "ECHO HARVEST: you farm sound, not crops — plant a whisper, harvest a choir, and sell silence to a town that forgot how to listen.";

// The gate counts characters: the pitch must be 1–140 characters, and it
// must be a single line, so no newline may sneak into it.
if (PITCH.length === 0 || PITCH.length > 140) {
  throw new Error(`pitch is ${PITCH.length} characters, must be 1-140`);
}
if (/[\r\n]/.test(PITCH)) {
  throw new Error("pitch must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Never delete the output directory itself — only its known contents.
mkdirSync(outDir, { recursive: true });
rmSync(join(outDir, "entry.txt"), { force: true });

writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");

// Verify the round trip: what landed on disk must be byte-identical to the pitch.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== PITCH) {
  throw new Error("written entry.txt does not match the pitch");
}
console.log(`wrote ${PITCH.length}-character pitch to ${join(outDir, "entry.txt")}`);
