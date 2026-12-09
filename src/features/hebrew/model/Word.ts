export type SyllableKind = "aberta" | "fechada";

export interface Syllable {
  /** The piece of the Hebrew word that forms this syllable. */
  readonly text: string;
  readonly translit: string;
  readonly kind: SyllableKind;
}

export interface Word {
  readonly id: string;
  /** Hebrew with niqqud, exactly as in the spec. */
  readonly hebrew: string;
  readonly translit: string;
  readonly translation?: string;
  /** Hand-curated division (decision D-003); never computed. */
  readonly syllables?: readonly Syllable[];
  readonly notes?: string;
}

/** A word whose curated syllables are known. */
export type SyllabifiedWord = Word & { readonly syllables: readonly Syllable[] };
