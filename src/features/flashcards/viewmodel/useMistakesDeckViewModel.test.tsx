import { renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import { InMemoryMistakesRepository } from "../model/InMemoryMistakesRepository";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { MISTAKES_DECK_ID } from "../model/mistakesDeck";
import { aCard } from "../model/testing/builders";
import { createWrapper, FakeClock } from "./testing/providers";
import { useMistakesDeckViewModel } from "./useMistakesDeckViewModel";

it("builds the 'Meus erros' deck from the saved mistakes", () => {
  const mistakes = new InMemoryMistakesRepository();
  mistakes.save([aCard({ id: "mistake-a", deckId: MISTAKES_DECK_ID })]);
  const wrapper = createWrapper(
    new InMemoryProgressRepository(),
    new FakeClock(new Date(2026, 0, 10)),
    mistakes,
  );

  const { result } = renderHook(() => useMistakesDeckViewModel(), { wrapper });

  expect(result.current).toMatchObject({ id: MISTAKES_DECK_ID, title: "Meus erros" });
  expect(result.current.cards.map((card) => card.id)).toEqual(["mistake-a"]);
});
