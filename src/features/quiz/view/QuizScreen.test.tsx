import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryMistakesRepository } from "@/features/flashcards/model/InMemoryMistakesRepository";
import { MistakesRepositoryContext } from "@/features/flashcards/viewmodel/MistakesRepositoryContext";
import { aCountVowels, aMcq, aQuiz, aSplit, aTrueFalse } from "../model/testing/builders";
import { QuizScreen } from "./QuizScreen";

const quiz = aQuiz(
  aMcq({ id: "q-mcq", prompt: "Which one?", options: ["A", "B", "C"], answer: 1 }),
  aTrueFalse({ id: "q-tf", prompt: "Is it so?", answer: true }),
  aSplit({ id: "q-split" }),
  aCountVowels({ id: "q-count", answer: 2 }),
);

let repository: InMemoryMistakesRepository;

function renderQuiz() {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MistakesRepositoryContext value={repository}>{children}</MistakesRepositoryContext>
  );
  return render(<QuizScreen quiz={quiz} />, { wrapper });
}

const nextButton = () => screen.getByRole("button", { name: /próxima pergunta|ver resultado/i });

async function answerMcq(user: ReturnType<typeof userEvent.setup>, option: string) {
  await user.click(screen.getByRole("radio", { name: new RegExp(`^${option}`) }));
  await user.click(screen.getByRole("button", { name: "Responder" }));
}

beforeEach(() => {
  repository = new InMemoryMistakesRepository();
});

describe("QuizScreen", () => {
  it("shows the first question, its position, and moves focus to the question", () => {
    renderQuiz();

    expect(screen.getByRole("heading", { name: "Which one?" })).toHaveFocus();
    expect(screen.getByText("Pergunta 1 de 4")).toBeInTheDocument();
  });

  describe("multiple choice", () => {
    it("only lets the learner answer after choosing an option", async () => {
      const user = userEvent.setup();
      renderQuiz();
      expect(screen.getByRole("button", { name: "Responder" })).toBeDisabled();

      await user.click(screen.getByRole("radio", { name: "B" }));

      expect(screen.getByRole("button", { name: "Responder" })).toBeEnabled();
    });

    it("confirms a right answer, locks the options and focuses the next button", async () => {
      const user = userEvent.setup();
      renderQuiz();

      await answerMcq(user, "B");

      expect(screen.getByRole("status")).toHaveTextContent("Correto!");
      expect(screen.getByRole("radio", { name: /^B/ })).toBeDisabled();
      expect(nextButton()).toHaveFocus();
    });

    it("explains a wrong answer and marks both the chosen and the right option with text", async () => {
      const user = userEvent.setup();
      renderQuiz();

      await answerMcq(user, "A");

      const feedback = screen.getByRole("status");
      expect(feedback).toHaveTextContent("Incorreto.");
      expect(feedback).toHaveTextContent("Resposta certa: B");
      expect(feedback).toHaveTextContent("Because B.");
      expect(screen.getByText("✗ Sua resposta")).toBeInTheDocument();
      expect(screen.getByText("✓ Resposta certa")).toBeInTheDocument();
    });
  });

  it("answers true/false with a single click", async () => {
    const user = userEvent.setup();
    renderQuiz();
    await answerMcq(user, "B");
    await user.click(nextButton());

    await user.click(screen.getByRole("button", { name: "Falso" }));

    expect(screen.getByRole("status")).toHaveTextContent("Incorreto.");
    expect(screen.getByRole("button", { name: /^Verdadeiro/ })).toBeDisabled();
  });

  describe("split the word", () => {
    async function openSplitQuestion(user: ReturnType<typeof userEvent.setup>) {
      await answerMcq(user, "B");
      await user.click(nextButton());
      await user.click(screen.getByRole("button", { name: "Verdadeiro" }));
      await user.click(nextButton());
    }

    it("toggles a cut between two letters and shows it with a sign, not only a color", async () => {
      const user = userEvent.setup();
      renderQuiz();
      await openSplitQuestion(user);
      const cut = screen.getByRole("button", { name: "Cortar depois da letra 1" });
      expect(cut).toHaveAttribute("aria-pressed", "false");

      await user.click(cut);

      expect(cut).toHaveAttribute("aria-pressed", "true");
      expect(cut).toHaveTextContent("|");
      await user.click(cut);
      expect(cut).toHaveAttribute("aria-pressed", "false");
    });

    it("accepts the right cuts and shows the syllables with their kinds", async () => {
      const user = userEvent.setup();
      renderQuiz();
      await openSplitQuestion(user);

      await user.click(screen.getByRole("button", { name: "Cortar depois da letra 1" }));
      await user.click(screen.getByRole("button", { name: "Conferir" }));

      expect(screen.getByRole("status")).toHaveTextContent("Correto!");
      expect(screen.getByText(/a \(aberta\)/)).toBeInTheDocument();
      expect(screen.getByText(/bag \(fechada\)/)).toBeInTheDocument();
    });

    it("rejects missing cuts and explains the right division", async () => {
      const user = userEvent.setup();
      renderQuiz();
      await openSplitQuestion(user);

      await user.click(screen.getByRole("button", { name: "Conferir" }));

      expect(screen.getByRole("status")).toHaveTextContent("Incorreto.");
      expect(screen.getByRole("status")).toHaveTextContent("a·bag (aberta + fechada)");
    });
  });

  describe("results", () => {
    async function finishQuiz(user: ReturnType<typeof userEvent.setup>) {
      await answerMcq(user, "A");
      await user.click(nextButton());
      await user.click(screen.getByRole("button", { name: "Verdadeiro" }));
      await user.click(nextButton());
      await user.click(screen.getByRole("button", { name: "Cortar depois da letra 1" }));
      await user.click(screen.getByRole("button", { name: "Conferir" }));
      await user.click(nextButton());
      await user.click(screen.getByRole("button", { name: "2 vogais" }));
      await user.click(screen.getByRole("button", { name: "Ver resultado" }));
    }

    it("shows the score and sends the wrong answers to 'Meus erros'", async () => {
      const user = userEvent.setup();
      renderQuiz();

      await finishQuiz(user);

      expect(screen.getByRole("status")).toHaveTextContent("Você acertou 3 de 4 (75%).");
      expect(
        screen.getByText("1 pergunta foi adicionada ao baralho Meus erros."),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Revisar meus erros" })).toHaveAttribute(
        "href",
        "/flashcards/meus-erros",
      );
      expect(repository.load().map((card) => card.id)).toEqual(["mistake-q-mcq"]);
    });

    it("lets the learner take the quiz again", async () => {
      const user = userEvent.setup();
      renderQuiz();
      await finishQuiz(user);

      await user.click(screen.getByRole("button", { name: "Refazer o quiz" }));

      expect(screen.getByText("Pergunta 1 de 4")).toBeInTheDocument();
    });
  });
});
