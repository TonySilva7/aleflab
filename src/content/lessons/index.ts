import type { Lesson } from "@/features/lessons/model/Lesson";

/** Every lesson of the course; a new lesson is a new file added to this list. */
export const LESSONS: readonly Lesson[] = [];

export function findLesson(lessonId: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === lessonId);
}
