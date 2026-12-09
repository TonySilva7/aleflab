export type CardKind = "vocab" | "concept";

export interface Card {
  readonly id: string;
  readonly deckId: string;
  /** Hebrew word for "vocab" cards; a question in Portuguese for "concept" cards. */
  readonly front: string;
  readonly back: string;
  readonly kind: CardKind;
}

export interface Deck {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly cards: readonly Card[];
}
