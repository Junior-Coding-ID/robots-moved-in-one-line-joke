import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");

// Gate bounty: 1 baris, 1–240 karakter.
if (text.length < 1 || text.length > 240) {
  console.error(`gate FAIL: entry is ${text.length} chars, must be 1-240`);
  process.exit(1);
}
if (text.includes("\n")) {
  console.error("gate FAIL: entry must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(`wrote ${text.length} chars to /output/entry.txt`);
