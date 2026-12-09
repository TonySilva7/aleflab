import { isDraft } from "@/features/curriculum/model/curriculumQueries";
import type { QuizEntry } from "@/features/quiz/model/QuizEntry";
import { CURRICULUM } from "../curriculum";
import { findQuiz } from ".";

/** The quizzes of each module, in the order of the trail. */
export const QUIZ_ENTRIES: readonly QuizEntry[] = CURRICULUM.modules.flatMap((module) =>
  module.quizIds.flatMap((quizId) => {
    const quiz = findQuiz(quizId);
    return quiz ? [{ quiz, moduleTitle: module.title, isDraft: isDraft(module) }] : [];
  }),
);
