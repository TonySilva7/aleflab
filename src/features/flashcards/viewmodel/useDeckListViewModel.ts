import { useState } from "react";
import { useProgressRepository } from "@/features/progress/viewmodel/ProgressRepositoryContext";
import { useClock } from "@/shared/hooks/ClockContext";
import type { Deck } from "../model/Card";
import { buildMistakesDeck } from "../model/mistakesDeck";
import { summarizeDeck, type DeckSummary } from "../model/summarizeDeck";
import { useMistakesRepository } from "./MistakesRepositoryContext";

export interface DeckListItem {
  readonly deck: Deck;
  readonly summary: DeckSummary;
}

/**
 * Fixed decks plus "Meus erros", each with its study counters. Reads saved data on
 * mount, so mount it in the browser only.
 */
export function useDeckListViewModel(decks: readonly Deck[]): readonly DeckListItem[] {
  const progressRepository = useProgressRepository();
  const mistakesRepository = useMistakesRepository();
  const clock = useClock();
  const [items] = useState(() => {
    const snapshot = progressRepository.load();
    const now = clock.now();
    const allDecks = [...decks, buildMistakesDeck(mistakesRepository.load())];
    return allDecks.map((deck) => ({ deck, summary: summarizeDeck(deck, snapshot, now) }));
  });
  return items;
}
