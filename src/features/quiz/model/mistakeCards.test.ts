import { describe, expect, it } from "vitest";
import { MISTAKES_DECK_ID } from "@/features/flashcards/model/mistakesDeck";
import { buildMistakeCards } from "./mistakeCards";
import { advance, startQuiz, submitAnswer } from "./QuizSession";
import { aCountVowels, aMcq, aQuiz } from "./testing/builders";

const quiz = aQuiz(
  aMcq({ id: "q1", options: ["A", "B", "C"], answer: 1, explanation: "Because B." }),
  aCountVowels({ id: "q2", answer: 2 }),
);

function sessionAnswered(first: number, second: number) {
  const afterFirst = advance(submitAnswer(startQuiz(quiz), { type: "mcq", choice: first }));
  return advance(submitAnswer(afterFirst, { type: "count-vowels", count: second }));
}

describe("buildMistakeCards", () => {
  it("creates no card when everything was right", () => {
    expect(buildMistakeCards(sessionAnswered(1, 2))).toEqual([]);
  });

  it("creates one card per wrong answer, with the question in front and the answer behind", () => {
    const cards = buildMistakeCards(sessionAnswered(0, 2));

    expect(cards).toEqual([
      {
        id: "mistake-q1",
        deckId: MISTAKES_DECK_ID,
        kind: "concept",
        front: "Which one?",
        back: "B. Because B.",
      },
    ]);
  });

  it("gives the same id to the same question, so a repeated mistake is not duplicated", () => {
    const first = buildMistakeCards(sessionAnswered(0, 2));
    const second = buildMistakeCards(sessionAnswered(2, 2));

    expect(first[0].id).toBe(second[0].id);
  });

  it("covers every kind of question", () => {
    const ids = buildMistakeCards(sessionAnswered(0, 9)).map((card) => card.id);

    expect(ids).toEqual(["mistake-q1", "mistake-q2"]);
  });

  it("does not double the final period when the right answer already ends with one", () => {
    const sentenceQuiz = aQuiz(
      aMcq({ id: "q1", options: ["A.", "B sentence."], answer: 1, explanation: "More." }),
    );
    const session = advance(submitAnswer(startQuiz(sentenceQuiz), { type: "mcq", choice: 0 }));

    expect(buildMistakeCards(session)[0].back).toBe("B sentence. More.");
  });
});
