// Entry for make.fun "The Last Slice Says Goodbye" (u-starguin-the-last-slice-says-goodbye-acce4e5c).
// Writes exactly one line: the farewell speech of the last slice of pizza, spoken just before the bite.
// Gate 1-200 chars: this line is 128 chars (130 bytes UTF-8: the em dash is 3 bytes).
// Verified byte-identical on re-run; no trailing newline, so the gate counts the line only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Don't feel guilty \u2014 you saved me for last because I'm the best in the box, and I've been rehearsing this goodbye since the oven.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
