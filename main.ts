// The Alarm Clock's Funniest Excuse — entry program.
// Writes one line (at most 100 characters) to /output/entry.txt:
// the excuse an alarm clock gives for letting its owner sleep in,
// spoken by the clock itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I did ring — you hit snooze so hard I filed for early retirement.";

// The sealed scorer only accepts 1–100 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 100) {
    throw new Error(
      `entry line must be 1-100 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading/trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
