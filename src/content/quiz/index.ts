import type { Quiz } from "@/features/quiz/model/Question";
import { ALPHABET_QUIZ, CONSONANTS_QUIZ, MARKERS_QUIZ, VOWELS_QUIZ } from "./level1Quizzes";
import { LESSON_QUIZ } from "./lessonQuiz";

/** Every quiz offered to the learner; a new quiz is a new file added to this list. */
export const QUIZZES: readonly Quiz[] = [ALPHABET_QUIZ, CONSONANTS_QUIZ, VOWELS_QUIZ, MARKERS_QUIZ, LESSON_QUIZ];

export function findQuiz(quizId: string): Quiz | undefined {
  return QUIZZES.find((quiz) => quiz.id === quizId);
}
