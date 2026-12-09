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

  it("draws wrong options only from the candidates of a question when it has them", () => {
    const only = buildChoiceQuiz(description, [{ ...items[0], candidates: ["p", "q", "r"] }, items[1]]);
    const first = only.questions[0];

    expect(first.type === "mcq" && first.options.filter((option) => option !== items[0].answer).every((option) => ["p", "q", "r"].includes(option))).toBe(true);
  });

  it("can use extra answers as wrong options only", () => {
    const withExtras = buildChoiceQuiz(description, items.slice(0, 2), ["x", "y", "z"]);
    const first = withExtras.questions[0];

    expect(first.type === "mcq" && first.options).toHaveLength(4);
    expect(first.type === "mcq" && first.options.filter((option) => ["x", "y", "z"].includes(option)).length).toBeGreaterThan(0);
    expect(first.type === "mcq" && ["x", "y", "z"].includes(first.options[first.answer])).toBe(false);
  });
});
