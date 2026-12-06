// SPDX-License-Identifier: MIT
// Machine-Written Warning Labels, One Line Each
// make.fun bounty u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
// Writes one sentence of warning-label copy to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WARNING: The human operating this device has ignored eleven updates, two manuals, and one fire alarm, and still blames the machine.";

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not whitespace-only. Count code points so the check matches the gate.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry is ${charCount} characters, outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
