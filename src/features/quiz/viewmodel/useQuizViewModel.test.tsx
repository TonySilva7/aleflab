import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryMistakesRepository } from "@/features/flashcards/model/InMemoryMistakesRepository";
import type { MistakesRepository } from "@/features/flashcards/model/MistakesRepository";
import { MistakesRepositoryContext } from "@/features/flashcards/viewmodel/MistakesRepositoryContext";
import { InMemoryActivityRepository } from "@/features/progress/model/InMemoryActivityRepository";
import { ActivityRepositoryContext } from "@/features/progress/viewmodel/ActivityRepositoryContext";
import { ClockContext } from "@/shared/hooks/ClockContext";
import { aMcq, aQuiz, aTrueFalse } from "../model/testing/builders";
import { useQuizViewModel } from "./useQuizViewModel";

const quiz = aQuiz(aMcq({ id: "q1", answer: 1 }), aTrueFalse({ id: "q2", answer: true }));
const right = { type: "mcq", choice: 1 } as const;
const wrong = { type: "mcq", choice: 0 } as const;

let repository: InMemoryMistakesRepository;

function renderViewModel(target: MistakesRepository = repository) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MistakesRepositoryContext value={target}>{children}</MistakesRepositoryContext>
  );
  return renderHook(() => useQuizViewModel(quiz), { wrapper });
}

function answerAll(
  result: ReturnType<typeof renderViewModel>["result"],
  first: typeof right | typeof wrong,
) {
  act(() => result.current.submit(first));
  act(() => result.current.next());
  act(() => result.current.submit({ type: "tf", value: true }));
  act(() => result.current.next());
}

beforeEach(() => {
  repository = new InMemoryMistakesRepository();
});

describe("useQuizViewModel", () => {
  it("starts on the first question with no feedback", () => {
    const { result } = renderViewModel();

    expect(result.current.question?.id).toBe("q1");
    expect(result.current.position).toBe(0);
    expect(result.current.total).toBe(2);
    expect(result.current.feedback).toBeUndefined();
  });

  it("gives immediate feedback with the right answer and the explanation", () => {
    const { result } = renderViewModel();

    act(() => result.current.submit(wrong));

    expect(result.current.feedback).toEqual({
      answer: wrong,
      isCorrect: false,
      correctAnswer: "B",
      explanation: "Because B.",
    });
  });

  it("keeps the first answer if the question is answered twice", () => {
    const { result } = renderViewModel();

    act(() => result.current.submit(wrong));
    act(() => result.current.submit(right));

    expect(result.current.feedback?.isCorrect).toBe(false);
  });

  it("does not move on before an answer", () => {
    const { result } = renderViewModel();

    act(() => result.current.next());

    expect(result.current.position).toBe(0);
  });

  it("flags the last question so the button can say 'ver resultado'", () => {
    const { result } = renderViewModel();
    expect(result.current.isLastQuestion).toBe(false);

    act(() => result.current.submit(right));
    act(() => result.current.next());

    expect(result.current.isLastQuestion).toBe(true);
  });

  it("finishes with the score and no mistakes when everything is right", () => {
    const { result } = renderViewModel();

    answerAll(result, right);

    expect(result.current.isFinished).toBe(true);
    expect(result.current.score).toEqual({ correct: 2, total: 2, percent: 100 });
    expect(result.current.mistakesAdded).toBe(0);
    expect(repository.load()).toEqual([]);
  });

  it("turns each wrong answer into a card of 'Meus erros' when the quiz finishes", () => {
    const { result } = renderViewModel();

    answerAll(result, wrong);

    expect(result.current.score.correct).toBe(1);
    expect(result.current.mistakesAdded).toBe(1);
    expect(result.current.wrongAnswers).toEqual([
      { id: "q1", prompt: "Which one?", correctAnswer: "B" },
    ]);
    expect(repository.load().map((card) => card.id)).toEqual(["mistake-q1"]);
  });

  it("saves a wrong answer at once, so it is kept even if the learner leaves before the end", () => {
    const { result } = renderViewModel();

    act(() => result.current.submit(wrong));

    expect(repository.load().map((card) => card.id)).toEqual(["mistake-q1"]);
    expect(result.current.isFinished).toBe(false);
  });

  it("saves nothing for a right answer", () => {
    const { result } = renderViewModel();

    act(() => result.current.submit(right));

    expect(repository.load()).toEqual([]);
  });

  it("counts a mistake only once, when the same question is answered again", () => {
    const { result } = renderViewModel();
    act(() => result.current.submit(wrong));

    act(() => result.current.submit(right));

    expect(repository.load()).toHaveLength(1);
    expect(result.current.mistakesAdded).toBe(1);
  });

  it("does not duplicate a mistake that is already in 'Meus erros'", () => {
    const first = renderViewModel();
    answerAll(first.result, wrong);
    first.unmount();

    const second = renderViewModel();
    answerAll(second.result, wrong);

    expect(repository.load()).toHaveLength(1);
    expect(second.result.current.mistakesAdded).toBe(0);
  });

  it("starts over when restarted", () => {
    const { result } = renderViewModel();
    answerAll(result, wrong);

    act(() => result.current.restart());

    expect(result.current.isFinished).toBe(false);
    expect(result.current.position).toBe(0);
    expect(result.current.mistakesAdded).toBe(0);
  });

  it("reports when the mistakes could not be saved", () => {
    const failing: MistakesRepository = {
      load: () => [],
      save: () => ({ ok: false, reason: "storage-unavailable" }),
    };
    const { result } = renderViewModel(failing);

    answerAll(result, wrong);

    expect(result.current.hasSaveError).toBe(true);
    expect(result.current.isFinished).toBe(true);
  });
});

describe("useQuizViewModel activity", () => {
  it("records the score when the quiz finishes, and not before", () => {
    const activity = new InMemoryActivityRepository();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <ClockContext value={{ now: () => new Date(2026, 2, 10, 9) }}>
        <ActivityRepositoryContext value={activity}>
          <MistakesRepositoryContext value={repository}>{children}</MistakesRepositoryContext>
        </ActivityRepositoryContext>
      </ClockContext>
    );
    const { result } = renderHook(() => useQuizViewModel(quiz), { wrapper });

    act(() => result.current.submit(right));
    act(() => result.current.next());
    expect(activity.load().quizResults).toEqual([]);
    act(() => result.current.submit({ type: "tf", value: false }));
    act(() => result.current.next());

    expect(activity.load().quizResults).toMatchObject([{ quizId: quiz.id, correct: 1, total: 2 }]);
    expect(activity.load().studyDays).toEqual(["2026-03-10"]);
  });
});
