import {
  findCardProgress,
  type ProgressSnapshot,
} from "@/features/progress/model/ProgressSnapshot";
import type { Deck } from "./Card";
import { isDue } from "./studyQueue";

export interface DeckSummary {
  readonly total: number;
  /** Cards never studied. */
  readonly newCount: number;
  /** Studied cards whose review date has arrived. */
  readonly reviewCount: number;
}

export function summarizeDeck(deck: Deck, snapshot: ProgressSnapshot, now: Date): DeckSummary {
  let newCount = 0;
  let reviewCount = 0;
  for (const card of deck.cards) {
    const progress = findCardProgress(snapshot, card.id);
    if (!progress) newCount += 1;
    else if (isDue(progress, now)) reviewCount += 1;
  }
  return { total: deck.cards.length, newCount, reviewCount };
}
