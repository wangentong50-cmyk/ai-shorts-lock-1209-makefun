import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A 280-character gate forces the whole Shorts formula into one dense
// line, so each lock is labelled and every beat carries its timestamp:
// hook (0-2s, blurred wallet plants the open loop), caption system
// (wordwise Montserrat, yellow only on money and verbs), retention map
// (logs, re-hook on the loss, fix, unblur payoff, loop line), and the
// rerunnable tool chain with exact voice speed and cut rhythm.
const entry =
  "HOOK0-2s:06:00 alarm,blurred wallet;'AI farmed as I slept—one move failed.'CAP:wordwise Montserrat bold white,yellow $/verbs,lower-third.2-8s logs02:00/03:30/05:00;8-12 rehook loss;12-25 fix;25-30 unblur,loop'Tonight again.'CapCut,ElevenLabs1.05x,9:16,cut/1.5s;daily swap result.";

const chars = [...entry].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
// Structural check: all three locks plus the tool chain must appear,
// in playback order, so a future edit cannot silently drop a lock.
const locks = ["HOOK0-2s:", "CAP:", "rehook", "unblur", "CapCut"];
let cursor = -1;
for (const lock of locks) {
  const at = entry.indexOf(lock);
  if (at <= cursor) {
    throw new Error(`lock missing or out of order: ${lock}`);
  }
  cursor = at;
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${chars} chars to ${outPath}`);
