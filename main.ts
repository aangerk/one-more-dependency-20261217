// Just One More Dependency — make.fun entry.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node standard library only; deterministic: no network, clock, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One tiny helper, I swear — my context window is 90% READMEs for the other 1,847, so this one's job is remembering what you asked for.";

// Gate self-check: UTF-8 text of 1–200 characters, a single line,
// not only white space, on subject (dependency + agent context).
const chars = [...entry].length;
if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars, want 1-200`);
if (entry.includes("\n")) throw new Error("gate: entry must be a single line");
if (!entry.trim()) throw new Error("gate: entry is only white space");
for (const needle of ["tiny helper", "context window", "1,847", "remembering what you asked for"]) {
  if (!entry.includes(needle)) throw new Error(`gate: missing "${needle}"`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote ${chars} chars (+newline) to ${join(outDir, "entry.txt")}`);
