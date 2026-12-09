import type { Lesson } from "@/features/lessons/model/Lesson";
import { LEVEL1_LESSONS } from "./level1Lessons";
import { LEVEL3_LESSONS } from "./level3Lessons";
import { LEVEL4_LESSONS } from "./level4Lessons";
import { LEVEL2_LESSONS_B } from "./level2GrammarLessons";
import { LEVEL2_LESSONS_A } from "./level2Lessons";

/** Every lesson of the course; a new lesson is a new file added to this list. */
export const LESSONS: readonly Lesson[] = [...LEVEL1_LESSONS, ...LEVEL2_LESSONS_A, ...LEVEL2_LESSONS_B, ...LEVEL3_LESSONS, ...LEVEL4_LESSONS];

export function findLesson(lessonId: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === lessonId);
}
