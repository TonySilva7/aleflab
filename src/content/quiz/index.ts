import type { Quiz } from "@/features/quiz/model/Question";
import { WORD_ROLES_QUIZ } from "./level4Quizzes";
import { NOUN_STATES_QUIZ, ROOTS_QUIZ, SYNTAX_QUIZ, VERB_FORMS_QUIZ } from "./level3Quizzes";
import {
  ARTICLE_QUIZ,
  CONJUNCTIONS_QUIZ,
  GENDER_NUMBER_QUIZ,
  OBJECT_MARKER_QUIZ,
  PREPOSITIONS_QUIZ,
  VOCABULARY_PICTURES_QUIZ,
  VOCABULARY_QUIZ,
} from "./level2Quizzes";
import { ALPHABET_QUIZ, CONSONANTS_QUIZ, DAGESH_QUIZ, MARKERS_QUIZ, VOWELS_QUIZ } from "./level1Quizzes";
import { LESSON_QUIZ } from "./lessonQuiz";

/** Every quiz offered to the learner; a new quiz is a new file added to this list. */
export const QUIZZES: readonly Quiz[] = [
  ALPHABET_QUIZ,
  CONSONANTS_QUIZ,
  VOWELS_QUIZ,
  MARKERS_QUIZ,
  DAGESH_QUIZ,
  LESSON_QUIZ,
  VOCABULARY_QUIZ,
  VOCABULARY_PICTURES_QUIZ,
  ARTICLE_QUIZ,
  OBJECT_MARKER_QUIZ,
  PREPOSITIONS_QUIZ,
  CONJUNCTIONS_QUIZ,
  GENDER_NUMBER_QUIZ,
  NOUN_STATES_QUIZ,
  VERB_FORMS_QUIZ,
  ROOTS_QUIZ,
  SYNTAX_QUIZ,
  WORD_ROLES_QUIZ,
];

export function findQuiz(quizId: string): Quiz | undefined {
  return QUIZZES.find((quiz) => quiz.id === quizId);
}
