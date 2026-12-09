import type { Deck } from "./Card";

/** Decks shown together under one heading (the decks of a module). */
export interface DeckGroup {
  readonly id: string;
  readonly title: string;
  /** True when the content was not reviewed by a person yet. */
  readonly isDraft: boolean;
  readonly decks: readonly Deck[];
}
