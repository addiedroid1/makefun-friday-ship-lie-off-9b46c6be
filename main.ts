// The Friday Ship Lie-Off — entry program.
// Writes the chosen one-liner to /output/entry.txt.
// The line is the lie itself: tests passing twice, counted as a promise.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I pushed at 4:52 on Friday because the tests passed " +
  "twice, and twice is basically a promise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
