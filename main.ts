// Cat's Out-of-Office — one line, written to entry.txt.
// The grader reads /output as a different user, so the file must be
// world-readable: write it, then chmod 0644 explicitly before exiting
// (a plain write can land as 0600 under a tight umask, which got the
// previous round rejected as "entry.txt is not readable").

import * as fs from "node:fs";
import * as path from "node:path";

// Screened from twelve variants (see VARIANTS.md). The winner stacks
// three cat-specific calendar items in corporate language — the long
// sleep, the rejected meal, and the 3 a.m. zoomies — and lands the
// punch word last.
const line =
  "Out of office: my calendar is 17 hours of sleep, one meal I will reject, and violence at 3 a.m.";

const trimmed = line.trim();
if (trimmed !== line) {
  throw new Error("entry line must not have leading or trailing whitespace");
}
if (/[\r\n]/.test(line) || line.split("\n").length !== 1) {
  throw new Error("entry line must be exactly one line");
}
if (line.length === 0 || line.length > 110) {
  throw new Error(`entry line must be 1-110 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });

const file = path.join(outDir, "entry.txt");
fs.writeFileSync(file, line + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(file, 0o644);

// Verify what landed on disk: exactly one non-empty trimmed line
// (plus the trailing newline) within the character limit.
const written = fs.readFileSync(file, "utf8");
const body = written.endsWith("\n") ? written.slice(0, -1) : written;
if (body.includes("\n") || body.includes("\r")) {
  throw new Error("entry.txt must contain exactly one line");
}
if (body.trim() !== body || body.length === 0 || body.length > 110) {
  throw new Error(`entry.txt line must be trimmed and 1-110 chars, got ${body.length}`);
}
if (body !== line) {
  throw new Error("entry.txt does not match the selected line");
}
