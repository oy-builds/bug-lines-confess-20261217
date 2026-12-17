// Bug Lines Confess — one self-incriminating bug-report subject line.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Zero dependencies; runs on Node 22+.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final subject line: deadpan complaint, concrete blunder, turn on the
// last two words — the reporter never notices the cable loops into itself.
const subject =
  "Phone stuck at 1% all night even though the charging cable was plugged into itself";

function checkGate(text: string): void {
  // Kit gate: UTF-8, 1-200 characters, not only whitespace.
  if (text.length < 1 || text.length > 200) {
    throw new Error(`line must be 1-200 chars, got ${text.length}`);
  }
  if (text.trim() === "") throw new Error("line must not be blank");
  if (/[\r\n]/.test(text)) throw new Error("line must be a single line");
}

checkGate(subject);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, subject, "utf8");
console.log(`entry.txt: ${subject.length} chars -> ${target}`);
