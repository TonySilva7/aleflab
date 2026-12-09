export interface TextSegment {
  readonly kind: "hebrew" | "other";
  readonly text: string;
}

// Hebrew block (letters, niqqud, maqef, sof pasuk), the presentation forms and the dotted circle
// (U+25CC) that textbooks put under a sign shown alone, so a sign stays with its circle.
const HEBREW_CHARACTERS = "\\u0590-\\u05FF\\uFB1D-\\uFB4F\\u25CC";
const HEBREW_RUN = new RegExp(`([${HEBREW_CHARACTERS}]+)`);
const ONLY_HEBREW = new RegExp(`^[${HEBREW_CHARACTERS}]+$`);

/** Splits mixed text into runs of Hebrew and everything else, keeping every character. */
export function splitHebrewRuns(text: string): readonly TextSegment[] {
  return text
    .split(HEBREW_RUN)
    .filter((part) => part !== "")
    .map((part) => ({ kind: ONLY_HEBREW.test(part) ? "hebrew" : "other", text: part }));
}
