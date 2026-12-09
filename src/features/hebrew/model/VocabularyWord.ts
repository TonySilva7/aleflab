export type VocabularyKind = "substantivo" | "verbo" | "adjetivo";

/** A word to learn, taken from the dictionary form (the lemma) of a lexicon entry. */
export interface VocabularyWord {
  /** Strong's number, for instance "H559". */
  readonly id: string;
  readonly hebrew: string;
  /** Simple reading, computed by scripts/content/translit.py (a draft). */
  readonly translit: string;
  /** Meaning in Portuguese (a draft written from the lexicon entry). */
  readonly meaning: string;
  readonly theme: string;
  readonly kind: VocabularyKind;
  /** How many times the word occurs in the Hebrew Bible (OSHB). */
  readonly occurrences: number;
  /** First English gloss of the lexicon entry, kept as the source of the meaning. */
  readonly glossEn: string;
}
