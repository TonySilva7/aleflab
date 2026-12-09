import type { Card, Deck } from "./Card";

/** Also the URL segment of the deck page: /flashcards/meus-erros. */
export const MISTAKES_DECK_ID = "meus-erros";

export function buildMistakesDeck(cards: readonly Card[]): Deck {
  return {
    id: MISTAKES_DECK_ID,
    title: "Meus erros",
    description: "Perguntas do quiz que você errou, para revisar.",
    cards,
  };
}

/** Adds the new cards after the existing ones, keeping an existing card (and its progress) untouched. */
export function mergeMistakeCards(
  existing: readonly Card[],
  incoming: readonly Card[],
): readonly Card[] {
  const knownIds = new Set(existing.map((card) => card.id));
  return [...existing, ...incoming.filter((card) => !knownIds.has(card.id))];
}
