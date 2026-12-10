import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import type { DeckGroup } from "../model/DeckGroup";
import { aDeck, cardsNamed } from "../model/testing/builders";
import { createWrapper, FakeClock } from "../viewmodel/testing/providers";
import { DeckListScreen } from "./DeckListScreen";

const groups: DeckGroup[] = [
  {
    id: "module-1",
    title: "Primeiro módulo",
    isDraft: true,
    decks: [aDeck(...cardsNamed("a", "b", "c"))],
  },
];

function renderScreen(progress = new InMemoryProgressRepository(), decks = groups) {
  const Wrapper = createWrapper(progress, new FakeClock(new Date(2026, 0, 10, 9, 0)));
  return render(<DeckListScreen groups={decks} />, { wrapper: Wrapper });
}

describe("DeckListScreen", () => {
  it("links each deck to its study page and shows how much there is to study", () => {
    const progress = new InMemoryProgressRepository();
    progress.save(
      aSnapshotOf(aCardProgress({ cardId: "a", dueAt: new Date(2026, 0, 9).toISOString() })),
    );

    renderScreen(progress);

    expect(screen.getByRole("link", { name: /Deck/ })).toHaveAttribute(
      "href",
      "/flashcards/deck-1",
    );
    expect(screen.getByText("1 para revisar")).toBeInTheDocument();
    expect(screen.getByText("2 novos")).toBeInTheDocument();
    expect(screen.getByText("3 cartões")).toBeInTheDocument();
  });

  it("groups the decks under the title of their module and labels a draft with text", () => {
    renderScreen();

    const section = screen.getByRole("region", { name: /Primeiro módulo/ });
    expect(within(section).getByText("Rascunho")).toBeInTheDocument();
    expect(within(section).getByRole("link", { name: /Deck/ })).toBeInTheDocument();
  });

  it("lists 'Meus erros' in its own section, even before the learner has any mistake", () => {
    renderScreen(undefined, []);

    const section = screen.getByRole("region", { name: "Seus cartões" });
    expect(within(section).getByRole("link", { name: /Meus erros/ })).toHaveAttribute(
      "href",
      "/flashcards/meus-erros",
    );
    expect(within(section).getByText("Nenhum cartão ainda")).toBeInTheDocument();
  });
});
