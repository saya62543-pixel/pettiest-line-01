// The Pettiest Line a Program Ever Delivered.
// Writes one petty software betrayal line to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.
import * as fs from "node:fs";
import * as path from "node:path";

const TEXT =
  "My password manager forgot my bank password and remembered the Wi-Fi password of a café that closed in 2019.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate: the entry must be UTF-8 text of 1-140 characters, not only whitespace.
// Rejecting a bad text here keeps a broken entry from ever being written.
if (TEXT.length < 1 || TEXT.length > 140 || TEXT.trim().length === 0) {
  throw new Error("entry text must be 1-140 characters and not only whitespace");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, TEXT, "utf8");
