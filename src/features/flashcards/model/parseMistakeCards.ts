import type { Card, CardKind } from "./Card";
import { MISTAKES_DECK_ID } from "./mistakesDeck";

const CARD_KINDS: readonly CardKind[] = ["vocab", "concept"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isCardKind(value: unknown): value is CardKind {
  return CARD_KINDS.some((kind) => kind === value);
}

function parseCard(value: unknown): Card | null {
  if (!isRecord(value)) return null;
  const { id, deckId, front, back, kind } = value;
  if (deckId !== MISTAKES_DECK_ID) return null;
  if (!isNonEmptyString(id) || !isNonEmptyString(front) || !isNonEmptyString(back)) return null;
  if (!isCardKind(kind)) return null;
  return { id, deckId, front, back, kind };
}

/** Validates untrusted data (for example, parsed from storage); invalid or repeated cards are dropped. */
export function parseMistakeCards(raw: unknown): readonly Card[] {
  if (!Array.isArray(raw)) return [];
  const seenIds = new Set<string>();
  const cards: Card[] = [];
  for (const item of raw) {
    const card = parseCard(item);
    if (card && !seenIds.has(card.id)) {
      seenIds.add(card.id);
      cards.push(card);
    }
  }
  return cards;
}
