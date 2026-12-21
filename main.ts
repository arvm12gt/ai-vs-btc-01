import { mkdirSync, writeFileSync } from "node:fs";

// AI Stocks or Bitcoin: one line, at most 180 characters, commit to a side.
//
// Candidate tournament (18 drafted, pairwise eliminated):
//  1. Bitcoin wins: 21 million coins, infinite AI shares. (cliche scarcity)
//  2. AI stocks win because earnings compound and Bitcoin only reprices.
//  3. Jensen Huang sells shovels; Bitcoin holders wait for rain.
//  4. Bitcoin outperforms: no CEO can dilute a hard cap.
//  5. AI stocks outperform: four earnings seasons beat four halvings of hope.
//  6. Satya Nadella collects monthly rent from desks; Bitcoin collects dust.
//  7. Bitcoin wins the year the debt bill arrives and AI margins crack.
//  8. AI stocks win: cash flow is a floor, scarcity is only a story.
//  9. Michael Saylor must keep buying; Jensen Huang must keep shipping.
// 10. Bitcoin outperforms because AI capex ages in three years.
// 11. AI stocks outperform because buybacks shrink shares every quarter.
// 12. One asset reports profits, the other reports a price.
// 13. Bitcoin wins: governments print, chips depreciate, caps do not.
// 14. AI stocks win: every prompt pays a toll to someone with a ticker.
// 15. Jensen Huang gets four report cards; Bitcoin gets four mood swings.
// 16. Bitcoin outperforms: AI stocks need perfection, Bitcoin needs panic.
// 17. AI stocks outperform: revenue renews monthly, scarcity renews never.
// 18. Four earnings tests to prove cash flow versus four quarters of price.
//
// Elimination: pure scarcity lines (1, 4, 13) crowd the field and name no
// mechanism that changes within twelve months. Toll and shovel images
// (3, 14) are memorable but say nothing about timing. Saylor lines (9, 16)
// hinge on one buyer, which cuts both ways. Rent and dust (6) is vivid yet
// lacks a checkable anchor. The final paired 15 against 18: report cards
// versus mood swings is cute, but 18 carries the engine -- the number four
// is the calendar itself. AI companies must re-prove cash flow four times
// in the year, in public, on fixed dates; Bitcoin has no such test to pass
// or fail, only a price to quote. That asymmetry is the mechanism, Jensen
// Huang is the named person who cannot skip his tests, and the last beat
// reverses the picture: the supposedly solid asset is the one reporting
// nothing but price. Removing Jensen weakens it, removing four collapses
// the calendar logic, so both pass the density gate. Side taken: AI stocks,
// no hedge, both assets named, twelve months stated.
const ENTRY =
  "AI stocks outperform Bitcoin in 12 months: Jensen Huang gets four earnings tests to prove cash flow; Bitcoin gets four quarters reporting nothing but price.";

// Revision round: extracted the gate checks into one helper so the length
// is counted by code point (not UTF-16 units) in exactly one place, and
// the output directory honours MAKEFUN_OUTPUT_DIR for local grading while
// defaulting to /output in the sandbox.
function assertEntry(text: string): number {
  if (text !== text.trim()) throw new Error("surrounding whitespace");
  if (/[\r\n]/.test(text)) throw new Error("must be one line");
  const count = [...text].length;
  if (count < 1 || count > 180) throw new Error(`bad length ${count}`);
  return count;
}

const chars = assertEntry(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
console.log(`${chars} chars: ${ENTRY}`);
