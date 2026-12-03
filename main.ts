// alarm-clock-excuse-20261203: the funniest one-line excuse an alarm clock
// gives for failing to wake its owner, in the clock's own voice.
// Gate: 1-100 characters, one line, the excuse itself, not a description.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 100;
const ENTRY =
  "My snooze button and I eloped. We're very happy. You're late.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not a joke.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief demands the clock's own voice: first person, not a description.
if (!/\b(I|My|We're)\b/.test(ENTRY)) {
  throw new Error("entry should be spoken by the clock in first person");
}
if (!/snooze/i.test(ENTRY)) {
  // The brief demands the clock's own excuse: it must sound like the clock.
  throw new Error("entry should read as the alarm clock's own excuse");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
