import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I'm at 3% because you watched 'How to Sleep Better,' all 38 minutes, at 2:47 a.m.";

// Gate guard: the sealed scorer accepts 1-200 characters, and the task
// caps the line at 25 words. Fail loudly here rather than ship an
// invalid entry if the line is ever edited past either limit.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (wordCount > 25) {
  throw new Error(`entry must be 25 words or fewer, got ${wordCount}`);
}
if (!entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single non-empty line");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
console.log(entry);
