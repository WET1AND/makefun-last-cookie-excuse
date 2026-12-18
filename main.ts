// Revision after length check: 111/120 confirmed, kept as written.
// Entry: excuse for eating the last Christmas cookie, 120 cap.
// The excuse reframes theft as rescue: eating it saved
// Christmas, which is the absurd claim the line must sell.
// Santa checking the plate is the cultural detail everyone
// knows from childhood, so no setup words are wasted.
// One lonely cookie looking like lost belief is the closing
// image: the eater acted out of faith, not appetite.
// Family-friendly plain English, no brands, per the brief.
// Eight candidates were pairwise-judged in candidates.md; the
// reindeer and quality-control versions lost on warmth.
// Title is the line itself, matching the board hook pattern.
// Length is guarded in code so an edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I ate it to save Christmas: Santa checks the plate, and one lonely cookie looked like we had stopped believing.";
const CAP = 120;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
