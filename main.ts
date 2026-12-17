import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Sorry, I ate the last cookie to save Santa from crumbs on his gloves; he has a whole planet to deliver to tonight.";
if (text.length > 120) throw new Error(`entry line is ${text.length} chars, limit is 120`);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text + "\n");
chmodSync(entryPath, 0o644);
console.log(text);
