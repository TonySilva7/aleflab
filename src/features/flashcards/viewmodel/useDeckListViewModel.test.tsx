import { renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { InMemoryMistakesRepository } from "../model/InMemoryMistakesRepository";
import { MISTAKES_DECK_ID } from "../model/mistakesDeck";
import { aCard, aDeck, cardsNamed } from "../model/testing/builders";
import { createWrapper, FakeClock } from "./testing/providers";
import { useDeckListViewModel } from "./useDeckListViewModel";

it("summarizes each deck from the saved progress", () => {
  const repository = new InMemoryProgressRepository();
  repository.save(
    aSnapshotOf(aCardProgress({ cardId: "a", dueAt: new Date(2026, 0, 9).toISOString() })),
  );
  const clock = new FakeClock(new Date(2026, 0, 10, 9, 0));
  const decks = [aDeck(...cardsNamed("a", "b"))];

  const { result } = renderHook(() => useDeckListViewModel(decks), {
    wrapper: createWrapper(repository, clock),
  });

  expect(result.current[0].deck.id).toBe("deck-1");
  expect(result.current[0].summary).toEqual({ total: 2, newCount: 1, reviewCount: 1 });
});

it("ends with the 'Meus erros' deck, counting its cards as new", () => {
  const mistakes = new InMemoryMistakesRepository();
  mistakes.save([aCard({ id: "mistake-a", deckId: MISTAKES_DECK_ID })]);
  const wrapper = createWrapper(
    new InMemoryProgressRepository(),
    new FakeClock(new Date(2026, 0, 10, 9, 0)),
    mistakes,
  );

  const { result } = renderHook(() => useDeckListViewModel([aDeck(...cardsNamed("a"))]), {
    wrapper,
  });

  const last = result.current[result.current.length - 1];
  expect(last.deck.id).toBe(MISTAKES_DECK_ID);
  expect(last.summary).toEqual({ total: 1, newCount: 1, reviewCount: 0 });
});

it("lists 'Meus erros' even when there are no mistakes yet", () => {
  const wrapper = createWrapper(
    new InMemoryProgressRepository(),
    new FakeClock(new Date(2026, 0, 10)),
  );

  const { result } = renderHook(() => useDeckListViewModel([]), { wrapper });

  expect(result.current.map(({ deck }) => deck.id)).toEqual([MISTAKES_DECK_ID]);
  expect(result.current[0].summary.total).toBe(0);
});
