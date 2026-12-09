import { splitLetters } from "./splitLetters";
import type { Syllable } from "./Word";

/**
 * Where the syllables end, counted in letters from the start of the word.
 * For "al·ma·na" written with 5 letters split as 2 + 2 + 1, the breaks are [2, 4].
 */
export function syllableBreaks(syllables: readonly Syllable[]): readonly number[] {
  const breaks: number[] = [];
  let letters = 0;
  for (const syllable of syllables.slice(0, -1)) {
    letters += splitLetters(syllable.text).length;
    breaks.push(letters);
  }
  return breaks;
}
