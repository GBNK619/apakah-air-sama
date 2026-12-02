import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Air mineral dan air keran itu sama, bedanya cuma harga dan keyakinan.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read-back validation: the file on disk must be byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the expected line byte for byte");
}
if (written.length < 1 || written.length > 140 || written.includes("\n")) {
  throw new Error("entry.txt fails the 1-140 character, single-line gate");
}
console.log(`wrote ${line.length} characters to ${outPath} (read-back verified)`);
