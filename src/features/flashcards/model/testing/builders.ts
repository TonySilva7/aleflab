import type { Card, Deck } from "../Card";

export function aCard(overrides: Partial<Card> = {}): Card {
  return {
    id: "card-1",
    deckId: "deck-1",
    front: "front",
    back: "back",
    kind: "concept",
    ...overrides,
  };
}

export function aDeck(...cards: readonly Card[]): Deck {
  return { id: "deck-1", title: "Deck", description: "A deck", cards };
}

export function cardsNamed(...ids: readonly string[]): readonly Card[] {
  return ids.map((id) => aCard({ id }));
}
