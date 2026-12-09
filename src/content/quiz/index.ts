import type { Quiz } from "@/features/quiz/model/Question";
import { LESSON_QUIZ } from "./lessonQuiz";

/** Every quiz offered to the learner; a new quiz is a new file added to this list. */
export const QUIZZES: readonly Quiz[] = [LESSON_QUIZ];

export function findQuiz(quizId: string): Quiz | undefined {
  return QUIZZES.find((quiz) => quiz.id === quizId);
}
