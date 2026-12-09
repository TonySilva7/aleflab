import type { Answer } from "./Answer";
import type { Question, Quiz } from "./Question";
import { isCorrect } from "./questionBehavior";

export interface QuestionResult {
  readonly question: Question;
  readonly answer: Answer;
  readonly isCorrect: boolean;
}

/** `results[i]` is the answer to `quiz.questions[i]`; the learner is on `position`. */
export interface QuizSession {
  readonly quiz: Quiz;
  readonly position: number;
  readonly results: readonly QuestionResult[];
}

export interface QuizScore {
  readonly correct: number;
  readonly total: number;
  readonly percent: number;
}

export function startQuiz(quiz: Quiz): QuizSession {
  return { quiz, position: 0, results: [] };
}

export function currentQuestion(session: QuizSession): Question | undefined {
  return session.quiz.questions[session.position];
}

export function isFinished(session: QuizSession): boolean {
  return session.position >= session.quiz.questions.length;
}

/** The result of the current question, once it was answered. */
export function currentResult(session: QuizSession): QuestionResult | undefined {
  return session.results[session.position];
}

/** Records the answer to the current question. Ignored if there is none or it was already answered. */
export function submitAnswer(session: QuizSession, answer: Answer): QuizSession {
  const question = currentQuestion(session);
  if (!question || currentResult(session)) return session;
  const result = { question, answer, isCorrect: isCorrect(question, answer) };
  return { ...session, results: [...session.results, result] };
}

/** Moves on after feedback. Ignored while the current question is unanswered. */
export function advance(session: QuizSession): QuizSession {
  if (isFinished(session) || !currentResult(session)) return session;
  return { ...session, position: session.position + 1 };
}

export function wrongResults(session: QuizSession): readonly QuestionResult[] {
  return session.results.filter((result) => !result.isCorrect);
}

export function scoreOf(session: QuizSession): QuizScore {
  const correct = session.results.filter((result) => result.isCorrect).length;
  const total = session.quiz.questions.length;
  return { correct, total, percent: total === 0 ? 0 : Math.round((correct / total) * 100) };
}
