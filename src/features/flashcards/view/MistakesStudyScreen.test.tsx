import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { InMemoryMistakesRepository } from "../model/InMemoryMistakesRepository";
import { MISTAKES_DECK_ID } from "../model/mistakesDeck";
import { aCard } from "../model/testing/builders";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { createWrapper, FakeClock } from "../viewmodel/testing/providers";
import { MistakesStudyScreen } from "./MistakesStudyScreen";

const clock = new FakeClock(new Date(2026, 0, 10, 9, 0));

it("invites the learner to take the quiz when there are no mistakes", () => {
  const wrapper = createWrapper(new InMemoryProgressRepository(), clock);

  render(<MistakesStudyScreen />, { wrapper });

  expect(screen.getByRole("link", { name: "Fazer o quiz" })).toHaveAttribute("href", "/quiz");
});

it("studies the saved mistakes as a deck", () => {
  const mistakes = new InMemoryMistakesRepository();
  mistakes.save([
    aCard({ id: "mistake-a", deckId: MISTAKES_DECK_ID, front: "Why?", back: "Because." }),
  ]);
  const wrapper = createWrapper(new InMemoryProgressRepository(), clock, mistakes);

  render(<MistakesStudyScreen />, { wrapper });

  expect(screen.getByRole("heading", { name: "Meus erros" })).toBeInTheDocument();
  expect(screen.getByText("Why?")).toBeInTheDocument();
  expect(screen.getByText(/Cartão 1 de 1/)).toBeInTheDocument();
});
