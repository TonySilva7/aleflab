import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { aDeck, cardsNamed } from "../model/testing/builders";
import { createWrapper, FakeClock } from "../viewmodel/testing/providers";
import { DeckListScreen } from "./DeckListScreen";

it("links each deck to its study page and shows how much there is to study", () => {
  const repository = new InMemoryProgressRepository();
  repository.save(
    aSnapshotOf(aCardProgress({ cardId: "a", dueAt: new Date(2026, 0, 9).toISOString() })),
  );
  const Wrapper = createWrapper(repository, new FakeClock(new Date(2026, 0, 10, 9, 0)));

  render(<DeckListScreen decks={[aDeck(...cardsNamed("a", "b", "c"))]} />, { wrapper: Wrapper });

  expect(screen.getByRole("link", { name: /Deck/ })).toHaveAttribute("href", "/flashcards/deck-1");
  expect(screen.getByText("1 para revisar · 2 novos · 3 cartões")).toBeInTheDocument();
});

it("lists 'Meus erros' even before the learner has any mistake", () => {
  const Wrapper = createWrapper(
    new InMemoryProgressRepository(),
    new FakeClock(new Date(2026, 0, 10, 9, 0)),
  );

  render(<DeckListScreen decks={[]} />, { wrapper: Wrapper });

  expect(screen.getByRole("link", { name: /Meus erros/ })).toHaveAttribute(
    "href",
    "/flashcards/meus-erros",
  );
  expect(screen.getByText("Nenhum cartão ainda")).toBeInTheDocument();
});
