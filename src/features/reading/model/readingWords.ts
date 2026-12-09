import type { PassageVerse, PassageWord } from "@/features/hebrew/model/Passage";

const MAQEF = "־";
const SOF_PASUK = "׃";

export interface ReadingWord {
  readonly word: PassageWord;
  /** A maqef joins this word to the next one, so they are read together. */
  readonly followedByMaqef: boolean;
  readonly endsVerse: boolean;
}

/** The words of a verse with the punctuation that follows each one, found in the verse text. */
export function readingWords(verse: PassageVerse): readonly ReadingWord[] {
  let cursor = 0;
  return verse.words.map((word) => {
    cursor = verse.text.indexOf(word.text, cursor) + word.text.length;
    const next = verse.text[cursor];
    return { word, followedByMaqef: next === MAQEF, endsVerse: next === SOF_PASUK };
  });
}
