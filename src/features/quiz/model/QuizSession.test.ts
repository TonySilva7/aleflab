import { describe, expect, it } from "vitest";
import {
  advance,
  currentQuestion,
  currentResult,
  isFinished,
  scoreOf,
  startQuiz,
  submitAnswer,
  wrongResults,
} from "./QuizSession";
import { aMcq, aQuiz, aTrueFalse } from "./testing/builders";

const quiz = aQuiz(
  aMcq({ id: "q1", answer: 1 }),
  aTrueFalse({ id: "q2", answer: true }),
  aMcq({ id: "q3", answer: 0 }),
);
const right = { type: "mcq", choice: 1 } as const;
const wrong = { type: "mcq", choice: 2 } as const;

describe("QuizSession", () => {
  it("starts on the first question with no answers", () => {
    const session = startQuiz(quiz);

    expect(currentQuestion(session)?.id).toBe("q1");
    expect(currentResult(session)).toBeUndefined();
    expect(isFinished(session)).toBe(false);
  });

  it("records whether the answer was right", () => {
    expect(currentResult(submitAnswer(startQuiz(quiz), right))?.isCorrect).toBe(true);
    expect(currentResult(submitAnswer(startQuiz(quiz), wrong))?.isCorrect).toBe(false);
  });

  it("keeps the first answer when the same question is answered twice", () => {
    const answeredWrong = submitAnswer(startQuiz(quiz), wrong);

    const again = submitAnswer(answeredWrong, right);

    expect(again.results).toHaveLength(1);
    expect(currentResult(again)?.isCorrect).toBe(false);
  });

  it("does not advance before the current question is answered", () => {
    expect(advance(startQuiz(quiz)).position).toBe(0);
  });

  it("advances after an answer", () => {
    const session = advance(submitAnswer(startQuiz(quiz), right));

    expect(currentQuestion(session)?.id).toBe("q2");
    expect(currentResult(session)).toBeUndefined();
  });

  it("finishes after the last answer and ignores further moves", () => {
    let session = startQuiz(quiz);
    session = advance(submitAnswer(session, right));
    session = advance(submitAnswer(session, { type: "tf", value: true }));
    session = advance(submitAnswer(session, { type: "mcq", choice: 0 }));

    expect(isFinished(session)).toBe(true);
    expect(currentQuestion(session)).toBeUndefined();
    expect(advance(session)).toBe(session);
    expect(submitAnswer(session, right)).toBe(session);
  });

  it("scores the right answers and lists the wrong ones", () => {
    let session = startQuiz(quiz);
    session = advance(submitAnswer(session, right));
    session = advance(submitAnswer(session, { type: "tf", value: false }));
    session = advance(submitAnswer(session, { type: "mcq", choice: 0 }));

    expect(scoreOf(session)).toEqual({ correct: 2, total: 3, percent: 67 });
    expect(wrongResults(session).map((result) => result.question.id)).toEqual(["q2"]);
  });

  it("scores an empty quiz as zero", () => {
    expect(scoreOf(startQuiz(aQuiz()))).toEqual({ correct: 0, total: 0, percent: 0 });
  });
});
