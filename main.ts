import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, spoken to the birthday person: every step done right except
// the address, so the card comes home as a surprise for its own writer.
// The gate is 1-200 characters, one line, UTF-8; both checks run below
// before anything is written, so a bad edit fails loudly, not silently.
const ENTRY =
  "I remembered, bought your card, wrote a whole speech in it, sealed it, posted it to my own address, and opened it on your birthday like a surprise for me.";

const length = [...ENTRY].length;
if (length < 1 || length > 200) {
  console.error(`Entry must be 1-200 characters, got ${length}.`);
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("Entry must be exactly one line.");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${length}-character excuse to ${join(outputDir, "entry.txt")}`);
