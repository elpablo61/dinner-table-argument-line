import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.replace(/\r\n?/g, "\n");

if (text.trim().length === 0) throw new Error("entry.txt is empty");
if (text.length < 1 || text.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${text.length}`);
}
if (text.split("\n").length !== 1) {
  throw new Error("entry must be a single line");
}
const words = text.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry must be at most 25 words, got ${words}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
