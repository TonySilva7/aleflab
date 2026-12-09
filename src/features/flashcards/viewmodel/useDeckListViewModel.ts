import { useState } from "react";
import { useProgressRepository } from "@/features/progress/viewmodel/ProgressRepositoryContext";
import { useClock } from "@/shared/hooks/ClockContext";
import type { Deck } from "../model/Card";
import { summarizeDeck, type DeckSummary } from "../model/summarizeDeck";

export interface DeckListItem {
  readonly deck: Deck;
  readonly summary: DeckSummary;
}

/** Decks with their study counters. Reads saved progress on mount, so mount it in the browser only. */
export function useDeckListViewModel(decks: readonly Deck[]): readonly DeckListItem[] {
  const repository = useProgressRepository();
  const clock = useClock();
  const [items] = useState(() => {
    const snapshot = repository.load();
    const now = clock.now();
    return decks.map((deck) => ({ deck, summary: summarizeDeck(deck, snapshot, now) }));
  });
  return items;
}
