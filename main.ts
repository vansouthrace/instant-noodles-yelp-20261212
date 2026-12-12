import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ Third packet this week and he's eating me out of last night's unwashed mug; assignment due at nine, yet somehow I'm the bad decision.";

// The bounty caps the entry at 199 characters on a single line,
// so fail loudly instead of writing an entry that would be rejected.
if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry line must be 1-199 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${line} (${line.length} chars)`);
