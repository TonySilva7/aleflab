/** One piece of a word: a prefix (conjunction, preposition, article) or the main word. */
export interface WordPart {
  readonly text: string;
  /** Simple reading of this part alone (a draft computed by scripts/content/translit.py). */
  readonly translit: string;
  /** OSHB lemma of the part: a Strong's number, or a letter for a prefix ("c", "b", "d"...). */
  readonly lemma: string;
  /** OSHB morphology code of the part, for instance "R" or "Ncfsa". */
  readonly morph: string;
}

export interface PassageWord {
  readonly id: string;
  /** The whole word, with niqqud and without cantillation. */
  readonly text: string;
  /** Simple reading of the whole word (a draft). */
  readonly translit: string;
  readonly parts: readonly WordPart[];
  /** Draft meaning in Portuguese of the main part. */
  readonly meaning?: string;
  /** Dictionary form of the main part, from the lexicon. */
  readonly lemmaHebrew?: string;
  /** First English gloss of the lexicon entry, kept as the source of the meaning. */
  readonly glossEn?: string;
}

export interface PassageVerse {
  readonly number: number;
  readonly reference: string;
  /** The verse text, with maqef and sof pasuk, without cantillation. */
  readonly text: string;
  readonly words: readonly PassageWord[];
}

export interface Passage {
  readonly id: string;
  readonly title: string;
  readonly verses: readonly PassageVerse[];
}
