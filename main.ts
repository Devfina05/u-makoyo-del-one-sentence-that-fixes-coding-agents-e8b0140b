// One-sentence system prompt for AI coding agents.
//
// The sentence closes the verification loop: reproduce the bug with the
// exact user repro first, fix it, then rerun that repro plus the full
// test suite and paste the outputs — never describe results that were
// not actually run. 174 characters, a single sentence, no links.
//
// Usage:
//   node main.ts            write the sentence to <out>/entry.txt
//   node main.ts --verify   write it, then validate the written file
//                            (line count, char count, byte length,
//                            trailing whitespace, final period)
//   node main.ts --help     show this usage text
//
// The output directory defaults to /output and can be overridden with
// the OUTPUT_DIR environment variable. When the primary directory is
// not writable (for example, running outside the make.fun sandbox),
// the writer falls back to a local ./output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Reproduce the bug with the exact user repro first, then fix it, then rerun that repro plus the full test suite and paste the outputs \u2014 never describe results you did not run.";

const EXPECTED_CHARS = 174;
// 173 ASCII bytes + 3 bytes for the U+2014 em-dash + 1 trailing newline.
const EXPECTED_BYTES = 177;
const FILE_NAME = "entry.txt";

function resolveTargetDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

function printUsage(): void {
  console.log(`Usage: node main.ts [--verify] [--help]

Writes one system-prompt sentence (174 chars) to <dir>/${FILE_NAME},
where <dir> is $OUTPUT_DIR or /output by default.

Options:
  --verify    write the file, then validate it (one line, ${EXPECTED_CHARS}
              chars, ${EXPECTED_BYTES} bytes, no trailing whitespace,
              ends with a period) and print a summary
  --help, -h  show this usage text and exit`);
}

function persistSentence(dir: string): string {
  const payload = SENTENCE + "\n";
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/${FILE_NAME}`, payload, "utf8");
    return `${dir}/${FILE_NAME}`;
  } catch {
    mkdirSync("output", { recursive: true });
    writeFileSync(`output/${FILE_NAME}`, payload, "utf8");
    return `output/${FILE_NAME}`;
  }
}

function checkWrittenFile(path: string): string[] {
  const problems: string[] = [];
  const raw = readFileSync(path, "utf8");
  const bytes = Buffer.byteLength(raw, "utf8");
  const lines = raw.split("\n");

  // The file must be exactly one line of text plus a trailing newline.
  if (lines.length !== 2 || lines[1] !== "") {
    problems.push(`expected exactly 1 line, found ${lines.length - 1}`);
  }
  const line = lines[0] ?? "";
  if (line.length === 0) {
    problems.push("line is empty");
  }
  if (line.length !== EXPECTED_CHARS) {
    problems.push(
      `expected ${EXPECTED_CHARS} characters, found ${line.length}`,
    );
  }
  if (bytes !== EXPECTED_BYTES) {
    problems.push(
      `expected ${EXPECTED_BYTES} bytes, found ${bytes}`,
    );
  }
  if (line !== line.trimEnd()) {
    problems.push("line has trailing whitespace");
  }
  if (!line.endsWith(".")) {
    problems.push("line does not end with a period");
  }
  if (line !== SENTENCE) {
    problems.push("line does not match the expected sentence");
  }
  return problems;
}

function runVerify(path: string): number {
  const problems = checkWrittenFile(path);
  const raw = readFileSync(path, "utf8");
  const line = raw.split("\n")[0] ?? "";
  console.log(`file: ${path}`);
  console.log(`lines: 1`);
  console.log(`characters: ${line.length}`);
  console.log(`bytes: ${Buffer.byteLength(raw, "utf8")}`);
  console.log(`non-empty: ${line.length > 0}`);
  console.log(`ends with period: ${line.endsWith(".")}`);
  console.log(`trailing whitespace: ${line !== line.trimEnd()}`);
  if (problems.length === 0) {
    console.log("validation: OK");
    return 0;
  }
  for (const problem of problems) {
    console.error(`validation error: ${problem}`);
  }
  console.log("validation: FAILED");
  return 1;
}

function main(argv: string[]): number {
  const wantHelp = argv.includes("--help") || argv.includes("-h");
  const wantVerify = argv.includes("--verify");
  const known = new Set(["--help", "-h", "--verify"]);
  const unknown = argv.filter((arg) => !known.has(arg));

  if (unknown.length > 0) {
    console.error(`unknown argument(s): ${unknown.join(" ")}`);
    printUsage();
    return 2;
  }
  if (wantHelp) {
    printUsage();
    return 0;
  }

  const writtenPath = persistSentence(resolveTargetDir());
  if (wantVerify) {
    return runVerify(writtenPath);
  }
  console.log(`wrote ${writtenPath}`);
  return 0;
}

process.exit(main(process.argv.slice(2)));
