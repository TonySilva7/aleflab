import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import type { DeckGroup } from "../model/DeckGroup";
import { InMemoryMistakesRepository } from "../model/InMemoryMistakesRepository";
import { MISTAKES_DECK_ID } from "../model/mistakesDeck";
import { aCard, aDeck, cardsNamed } from "../model/testing/builders";
import { createWrapper, FakeClock } from "./testing/providers";
import { useDeckListViewModel } from "./useDeckListViewModel";

const NOW = new Date(2026, 0, 10, 9, 0);
const group: DeckGroup = {
  id: "module-1",
  title: "Module 1",
  isDraft: true,
  decks: [aDeck(...cardsNamed("a", "b"))],
};

function renderViewModel(
  mistakes = new InMemoryMistakesRepository(),
  progress = new InMemoryProgressRepository(),
) {
  const wrapper = createWrapper(progress, new FakeClock(NOW), mistakes);
  return renderHook(() => useDeckListViewModel([group]), { wrapper });
}

describe("useDeckListViewModel", () => {
  it("makes one section per group, keeping its title and draft flag", () => {
    const { result } = renderViewModel();

    expect(result.current[0]).toMatchObject({ id: "module-1", title: "Module 1", isDraft: true });
    expect(result.current[0].items.map(({ deck }) => deck.id)).toEqual(["deck-1"]);
  });

  it("summarizes each deck from the saved progress", () => {
    const progress = new InMemoryProgressRepository();
    progress.save(
      aSnapshotOf(aCardProgress({ cardId: "a", dueAt: new Date(2026, 0, 9).toISOString() })),
    );

    const { result } = renderViewModel(undefined, progress);

    expect(result.current[0].items[0].summary).toEqual({ total: 2, newCount: 1, reviewCount: 1 });
  });

  it("ends with a section holding 'Meus erros', counting its cards as new", () => {
    const mistakes = new InMemoryMistakesRepository();
    mistakes.save([aCard({ id: "mistake-a", deckId: MISTAKES_DECK_ID })]);

    const { result } = renderViewModel(mistakes);

    const last = result.current[result.current.length - 1];
    expect(last.isDraft).toBe(false);
    expect(last.items[0].deck.id).toBe(MISTAKES_DECK_ID);
    expect(last.items[0].summary).toEqual({ total: 1, newCount: 1, reviewCount: 0 });
  });

  it("lists 'Meus erros' even when there are no mistakes yet", () => {
    const wrapper = createWrapper(new InMemoryProgressRepository(), new FakeClock(NOW));

    const { result } = renderHook(() => useDeckListViewModel([]), { wrapper });

    expect(result.current).toHaveLength(1);
    expect(result.current[0].items[0].summary.total).toBe(0);
  });
});
