import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "I rehearsed your speech for three weeks, delivered it to the wrong table, and now a retired colonel calls me son and sends me soup.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = outDir + "/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, excuse + "\n", "utf8");
console.log(excuse);
