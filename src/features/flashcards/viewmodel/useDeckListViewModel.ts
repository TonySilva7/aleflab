import { useState } from "react";
import { useProgressRepository } from "@/features/progress/viewmodel/ProgressRepositoryContext";
import { useClock } from "@/shared/hooks/ClockContext";
import type { Deck } from "../model/Card";
import type { DeckGroup } from "../model/DeckGroup";
import { buildMistakesDeck } from "../model/mistakesDeck";
import { summarizeDeck, type DeckSummary } from "../model/summarizeDeck";
import { useMistakesRepository } from "./MistakesRepositoryContext";

export interface DeckListItem {
  readonly deck: Deck;
  readonly summary: DeckSummary;
}

export interface DeckListSection {
  readonly id: string;
  readonly title: string;
  readonly isDraft: boolean;
  readonly items: readonly DeckListItem[];
}

const OWN_CARDS_SECTION = { id: "seus-cartoes", title: "Seus cartões", isDraft: false } as const;

/**
 * One section per group of decks, plus a last section with "Meus erros" (listed even while
 * empty). Reads saved data on mount, so mount it in the browser only.
 */
export function useDeckListViewModel(groups: readonly DeckGroup[]): readonly DeckListSection[] {
  const progressRepository = useProgressRepository();
  const mistakesRepository = useMistakesRepository();
  const clock = useClock();
  const [sections] = useState(() => {
    const snapshot = progressRepository.load();
    const now = clock.now();
    const itemsOf = (decks: readonly Deck[]) =>
      decks.map((deck) => ({ deck, summary: summarizeDeck(deck, snapshot, now) }));
    const groupSections = groups.map(({ id, title, isDraft, decks }) => ({
      id,
      title,
      isDraft,
      items: itemsOf(decks),
    }));
    const mistakesDeck = buildMistakesDeck(mistakesRepository.load());
    return [...groupSections, { ...OWN_CARDS_SECTION, items: itemsOf([mistakesDeck]) }];
  });
  return sections;
}
