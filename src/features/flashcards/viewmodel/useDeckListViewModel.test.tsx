import { renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { aDeck, cardsNamed } from "../model/testing/builders";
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

  expect(result.current.map(({ deck }) => deck.id)).toEqual(["deck-1"]);
  expect(result.current[0].summary).toEqual({ total: 2, newCount: 1, reviewCount: 1 });
});
