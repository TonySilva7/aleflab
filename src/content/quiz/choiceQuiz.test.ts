import { describe, expect, it } from "vitest";
import { buildChoiceQuiz, type ChoiceItem } from "./choiceQuiz";

const description = { id: "q", title: "T", description: "D", idPrefix: "p" };
const items: readonly ChoiceItem[] = ["a", "b", "c", "d", "e", "f"].map((answer) => ({
  id: answer,
  prompt: `Qual? ${answer}`,
  answer,
  explanation: `É ${answer}.`,
}));

describe("buildChoiceQuiz", () => {
  const quiz = buildChoiceQuiz(description, items);
  const questions = quiz.questions.flatMap((question) => (question.type === "mcq" ? [question] : []));

  it("makes one question per item, with a prefixed id", () => {
    expect(questions.map((question) => question.id)).toEqual(items.map((item) => `p-${item.id}`));
  });

  it("puts the right answer among four distinct options", () => {
    for (const [index, question] of questions.entries()) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.options[question.answer]).toBe(items[index].answer);
    }
  });

  it("only uses answers of the same set as wrong options", () => {
    const allowed = new Set(items.map((item) => item.answer));

    expect(questions.every((question) => question.options.every((option) => allowed.has(option)))).toBe(true);
  });

  it("does not always put the right answer in the same position", () => {
    expect(new Set(questions.map((question) => question.answer)).size).toBeGreaterThan(1);
  });

  it("is the same every time it is built", () => {
    expect(buildChoiceQuiz(description, items)).toEqual(quiz);
  });

  it("uses fewer options when the set is small", () => {
    const small = buildChoiceQuiz(description, items.slice(0, 3));
    const first = small.questions[0];

    expect(first.type === "mcq" && first.options).toHaveLength(3);
  });
});
