export type ParticleKind = "preposicao" | "conjuncao" | "objeto-direto";

/** A small word (preposition, conjunction, direct object marker) taken from a lexicon entry. */
export interface ParticleWord {
  /** Strong's number, for instance "H5921". */
  readonly id: string;
  readonly hebrew: string;
  /** Simple reading (a draft computed by scripts/content/translit.py). */
  readonly translit: string;
  /** Meaning in Portuguese (a draft written from the lexicon entry). */
  readonly meaning: string;
  readonly kind: ParticleKind;
  readonly occurrences: number;
  readonly glossEn: string;
}
