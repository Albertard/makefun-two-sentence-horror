// Two-Sentence Horror — make.fun entry
// Builds /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) holding one
// fixed two-sentence horror story, and refuses to write anything that
// fails the competition gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "The dentist found a second row of teeth growing behind mine and called it rare but harmless. " +
  "When I asked why they were already worn flat, as if they had been chewing for years, he went quiet and said the X-ray showed a mouth that was never mine.";

// The gate, as a single helper: a valid entry is non-blank UTF-8 text of
// 1-400 code points that reads as exactly two sentences — two full stops
// in total, the last character being one of them.
function storyPassesGate(story: string): string | null {
  const length = [...story].length;
  if (length < 1 || length > 400) {
    return `story is ${length} characters long, but the gate allows 1-400`;
  }
  if (story.trim() === "") {
    return "story contains only whitespace";
  }
  const fullStops = [...story].filter((ch) => ch === ".").length;
  if (fullStops !== 2 || !story.endsWith(".")) {
    return `story has ${fullStops} full stops, but it must be exactly two sentences`;
  }
  return null;
}

const problem = storyPassesGate(STORY);
if (problem !== null) {
  console.error(`invalid entry: ${problem}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, STORY, "utf8");
console.log(`wrote ${[...STORY].length}-character, 2-sentence entry to ${target}`);
