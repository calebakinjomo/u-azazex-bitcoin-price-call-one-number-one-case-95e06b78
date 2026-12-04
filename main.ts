// Bitcoin Price Call — one number, one case.
// Forecast for BTC/USD at 21:00 WIB (14:00 UTC) on Saturday 5 December 2026.
// Grounded in the live market at build time (Fri 4 Dec 2026, ~04:15 WAT):
//   BTC $52,221, -12% in 24h, after the Dec 2 NSA/CISA post-quantum warning
//   flushed ~$2.6B of leveraged longs and drove BTC to a ~$50,800 low
//   (lowest since Aug 2024) before buyers stepped in. No quantum break on
//   Bitcoin's cryptography has actually been demonstrated, so the sell-off
//   is fear and forced selling, not a broken thesis. Support $51,000-52,000,
//   resistance $55,100. A ~5% relief bounce back to that resistance over the
//   next ~35 hours is the most likely path; a break under $51,000 voids it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin $55,000 at 21:00 WIB Sat 5 Dec. The quantum panic flushed $2.6B of longs and BTC bottomed at $50,800 with no actual break shown, so dip buyers push it back to $55,100 resistance. A break below $51,000 support voids this.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const chars = [...FORECAST].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");

// Read-back verify: what landed on disk must be exactly the forecast,
// still 1–280 chars and not only whitespace, or the entry is invalid.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== FORECAST) {
  throw new Error("entry.txt read-back mismatch");
}
const writtenChars = [...written].length;
if (writtenChars < MIN_CHARS || writtenChars > MAX_CHARS || written.trim().length === 0) {
  throw new Error(`entry.txt read-back failed bounds check, got ${writtenChars} chars`);
}
console.log(`wrote /output/entry.txt (${chars} chars)`);
