import { expect, it } from "vitest";
import { QUIZ_ENTRIES } from "./entries";

it("lists every quiz with the title of its module", () => {
  expect(QUIZ_ENTRIES.map((entry) => [entry.quiz.id, entry.moduleTitle])).toEqual([["lesson", "Sílabas e guturais"]]);
});

it("marks quizzes of draft modules as drafts", () => {
  expect(QUIZ_ENTRIES.every((entry) => entry.isDraft)).toBe(true);
});
