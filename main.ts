// Funniest One-Line Programmer Horoscope (make.fun): one line, a
// horoscope for a programmer, at most 159 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mercury is in retrograde and so is your backlog: today the bug you closed in March returns with a new ticket number. Deploy before the moon files a report.";

// Write the line verbatim so every run is byte-identical — the stars
// were consulted and declined to review the code.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
