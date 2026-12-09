import type { Lesson } from "@/features/lessons/model/Lesson";
import { LEVEL1_LESSONS } from "./level1Lessons";

/** Every lesson of the course; a new lesson is a new file added to this list. */
export const LESSONS: readonly Lesson[] = [...LEVEL1_LESSONS];

export function findLesson(lessonId: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === lessonId);
}
