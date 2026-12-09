import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { aMcq, aQuiz } from "../model/testing/builders";
import { QuizList } from "./QuizList";

it("links each quiz to its page with its module, size and draft label", () => {
  const entries = [
    { quiz: aQuiz(aMcq({ id: "a" }), aMcq({ id: "b" })), moduleTitle: "Módulo X", isDraft: true },
  ];

  render(<QuizList entries={entries} />);

  const link = screen.getByRole("link", { name: /Quiz/ });
  expect(link).toHaveAttribute("href", "/quiz/quiz-1");
  expect(link).toHaveTextContent("Módulo X");
  expect(link).toHaveTextContent("2 perguntas");
  expect(link).toHaveTextContent("Rascunho");
});

it("does not label a reviewed quiz as a draft", () => {
  render(<QuizList entries={[{ quiz: aQuiz(aMcq()), moduleTitle: "M", isDraft: false }]} />);

  expect(screen.getByRole("link")).not.toHaveTextContent("Rascunho");
});
