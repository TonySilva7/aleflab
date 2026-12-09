import type { Card } from "./Card";

/** Whether the front of the card is a Hebrew text to show large (new kinds of cards are added here). */
export function hasHebrewFront(card: Card): boolean {
  return card.kind === "vocab";
}
