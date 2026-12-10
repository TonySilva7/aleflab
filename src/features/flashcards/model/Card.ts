/**
 * "vocab": the front is a Hebrew word. "concept": the front is a question in Portuguese.
 * These values are saved in the browser (cards of "Meus erros"): never rename them, only add new ones.
 */
export type CardKind = "vocab" | "concept";

export const CARD_KINDS: readonly CardKind[] = ["vocab", "concept"];

export interface Card {
  readonly id: string;
  readonly deckId: string;
  /** Hebrew word for "vocab" cards; a question in Portuguese for "concept" cards. */
  readonly front: string;
  readonly back: string;
  readonly kind: CardKind;
  /** A picture that helps to remember the meaning, shown on the back (a name in public/emoji). */
  readonly visual?: string;
  /** A recording of the pronunciation, played from the back (a path inside public/audio). */
  readonly audio?: string;
}

export interface Deck {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly cards: readonly Card[];
}
