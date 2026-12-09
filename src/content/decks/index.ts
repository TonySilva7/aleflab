import type { Deck } from "@/features/flashcards/model/Card";
import { CONCEPTS_DECK } from "./conceptsDeck";
import { VOCABULARY_DECK } from "./vocabularyDeck";

/** Every deck offered to the learner; a new deck is a new file added to this list. */
export const DECKS: readonly Deck[] = [VOCABULARY_DECK, CONCEPTS_DECK];

export function findDeck(deckId: string): Deck | undefined {
  return DECKS.find((deck) => deck.id === deckId);
}
