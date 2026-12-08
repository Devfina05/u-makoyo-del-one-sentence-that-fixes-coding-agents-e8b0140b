import { mkdirSync, writeFileSync } from "node:fs";

// One system-prompt sentence for AI coding agents: it closes the
// verification loop — reproduce, fix, rerun the repro plus the full
// suite, and paste the outputs instead of describing results that
// were never run. 174 characters, one sentence, no links.
const ENTRY =
  "Reproduce the bug with the exact user repro first, then fix it, then rerun that repro plus the full test suite and paste the outputs \u2014 never describe results you did not run.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
} catch {
  // Local fallback when /output is not writable (e.g. running outside
  // the make.fun sandbox); the sandbox run writes to /output/entry.txt.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", ENTRY, "utf8");
}
