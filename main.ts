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

if (line.includes("\n") || line.length === 0 || line.length > 110) {
  throw new Error(`entry line must be one line of 1-110 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });

const file = path.join(outDir, "entry.txt");
fs.writeFileSync(file, line + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(file, 0o644);
