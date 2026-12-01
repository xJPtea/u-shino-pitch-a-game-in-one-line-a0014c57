// Pitch a Game in One Line — entry program.
//
// It emits one pitch line, and nothing else, as entry.txt. The line names
// the game, shows the hook, and sketches one moment of play: a driver
// choosing who boards the last train out of a flooded city.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "The 4:47 Train: drive the last train out of a drowning city, choosing which 12 passengers ride and which 300 you leave on the platform.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate only accepts 1 to 140 characters, so refuse loudly instead of
// shipping a line the judge will never see.
if (PITCH.length < 1 || PITCH.length > 140 || PITCH.trim().length === 0) {
  throw new Error(`pitch fails the gate at ${PITCH.length} characters`);
}

mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, "entry.txt");
writeFileSync(entryPath, PITCH, "utf8");

// Read it back: a silent partial write must fail here, not on the server.
if (readFileSync(entryPath, "utf8") !== PITCH) {
  throw new Error("entry.txt does not match the pitch after writing");
}
