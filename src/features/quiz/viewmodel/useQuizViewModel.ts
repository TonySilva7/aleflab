import { useState } from "react";
import { useMistakesRepository } from "@/features/flashcards/viewmodel/MistakesRepositoryContext";
import { mergeMistakeCards } from "@/features/flashcards/model/mistakesDeck";
import type { MistakesRepository } from "@/features/flashcards/model/MistakesRepository";
import { useActivityRecorder } from "@/features/progress/viewmodel/useActivityRecorder";
import type { Answer } from "../model/Answer";
import { buildMistakeCards } from "../model/mistakeCards";
import type { Quiz } from "../model/Question";
import { correctAnswerOf, promptOf } from "../model/questionBehavior";
import {
  advance,
  currentQuestion,
  currentResult,
  isFinished,
  scoreOf,
  startQuiz,
  submitAnswer,
  wrongResults,
  type QuizSession,
} from "../model/QuizSession";

interface QuizState {
  readonly session: QuizSession;
  /** How many new cards were added to "Meus erros" when the quiz finished. */
  readonly mistakesAdded: number;
  readonly hasSaveError: boolean;
}

function freshState(quiz: Quiz): QuizState {
  return { session: startQuiz(quiz), mistakesAdded: 0, hasSaveError: false };
}

const NOTHING_SAVED = { mistakesAdded: 0, hasSaveError: false } as const;

/** Turns the wrong answers into "Meus erros" cards; nothing is written when there is nothing new. */
function saveMistakes(session: QuizSession, repository: MistakesRepository) {
  const existing = repository.load();
  const merged = mergeMistakeCards(existing, buildMistakeCards(session));
  if (merged.length === existing.length) return NOTHING_SAVED;
  return {
    mistakesAdded: merged.length - existing.length,
    hasSaveError: !repository.save(merged).ok,
  };
}

/** What the View shows; derived from the state, never stored. */
function describeQuiz({ session, mistakesAdded, hasSaveError }: QuizState) {
  const question = currentQuestion(session);
  const result = currentResult(session);
  return {
    quizTitle: session.quiz.title,
    question,
    position: session.position,
    total: session.quiz.questions.length,
    isLastQuestion: session.position === session.quiz.questions.length - 1,
    isFinished: isFinished(session),
    feedback: question &&
      result && {
        answer: result.answer,
        isCorrect: result.isCorrect,
        correctAnswer: correctAnswerOf(question),
        explanation: question.explanation,
      },
    score: scoreOf(session),
    wrongAnswers: wrongResults(session).map(({ question: wrong }) => ({
      id: wrong.id,
      prompt: promptOf(wrong),
      correctAnswer: correctAnswerOf(wrong),
    })),
    mistakesAdded,
    hasSaveError,
  };
}

/** State and actions of the quiz screen. Wrong answers become flashcards when the quiz finishes. */
export function useQuizViewModel(quiz: Quiz) {
  const repository = useMistakesRepository();
  const activity = useActivityRecorder();
  const [state, setState] = useState(() => freshState(quiz));

  const submit = (answer: Answer) => {
    const session = submitAnswer(state.session, answer);
    // A wrong answer becomes a card at once, not when the quiz ends: the learner may leave before.
    const isNewMistake = wrongResults(session).length > wrongResults(state.session).length;
    const saved = isNewMistake ? saveMistakes(session, repository) : NOTHING_SAVED;
    setState({
      ...state,
      session,
      mistakesAdded: state.mistakesAdded + saved.mistakesAdded,
      hasSaveError: state.hasSaveError || saved.hasSaveError,
    });
  };

  const next = () => {
    const session = advance(state.session);
    const justFinished = isFinished(session) && !isFinished(state.session);
    if (justFinished) {
      const { correct, total } = scoreOf(session);
      activity.recordQuiz({ quizId: session.quiz.id, correct, total });
    }
    setState({ ...state, session });
  };

  const restart = () => setState(freshState(quiz));

  return { ...describeQuiz(state), submit, next, restart };
}
