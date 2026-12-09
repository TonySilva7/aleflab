import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { splitLetters } from "@/features/hebrew/model/splitLetters";
import { syllableBreaks } from "@/features/hebrew/model/syllableBreaks";
import type { Question } from "@/features/quiz/model/Question";
import { LESSON_QUIZ } from "./lessonQuiz";

const spec = readFileSync(join(process.cwd(), "docs/spec/aleflab-spec.md"), "utf8");
const HEBREW_RUN = /[֐-׿]+/g;
const { questions } = LESSON_QUIZ;

function ofType<T extends Question["type"]>(type: T) {
  return questions.filter((question): question is Extract<Question, { type: T }> => question.type === type);
}

describe("LESSON_QUIZ", () => {
  it("has the 22 questions of the plan, grouped by type", () => {
    expect(ofType("mcq")).toHaveLength(6);
    expect(ofType("tf")).toHaveLength(6);
    expect(ofType("split")).toHaveLength(5);
    expect(ofType("count-vowels")).toHaveLength(5);
  });

  it("has unique question ids and an explanation on every question", () => {
    const ids = questions.map((question) => question.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(questions.every((question) => question.explanation.trim() !== "")).toBe(true);
  });

  it("uses only Hebrew that appears verbatim in the spec", () => {
    const text = JSON.stringify(LESSON_QUIZ);

    const missing = (text.match(HEBREW_RUN) ?? []).filter((run) => !spec.includes(run));

    expect(missing).toEqual([]);
  });

  describe("multiple choice", () => {
    it.each(ofType("mcq"))("$id has distinct options and a valid answer", (question) => {
      expect(question.options.length).toBeGreaterThanOrEqual(2);
      expect(new Set(question.options).size).toBe(question.options.length);
      expect(question.answer).toBeGreaterThanOrEqual(0);
      expect(question.answer).toBeLessThan(question.options.length);
    });

    it("does not always put the right answer in the same position", () => {
      expect(new Set(ofType("mcq").map((question) => question.answer)).size).toBeGreaterThan(1);
    });
  });

  describe("true/false", () => {
    it("has both true and false statements", () => {
      expect(new Set(ofType("tf").map((question) => question.answer))).toEqual(new Set([true, false]));
    });
  });

  describe("word exercises", () => {
    const wordQuestions = [...ofType("split"), ...ofType("count-vowels")];

    it.each(wordQuestions)("$id uses a word that is in the spec", (question) => {
      expect(spec).toContain(question.word.hebrew);
    });

    it.each(ofType("split"))("$id: the syllables rebuild the word, one vowel-bearing syllable each", ({ word }) => {
      expect(word.syllables.map((syllable) => syllable.text).join("")).toBe(word.hebrew);
      expect(word.syllables.every((syllable) => splitLetters(syllable.text).length > 0)).toBe(true);
    });

    it.each(ofType("split"))("$id: the breaks fall inside the word", ({ word }) => {
      const letters = splitLetters(word.hebrew).length;

      expect(syllableBreaks(word.syllables).every((position) => position > 0 && position < letters)).toBe(true);
    });

    it.each(ofType("count-vowels"))("$id: vowels equal syllables (spec 6.1)", ({ word, answer }) => {
      const sameWord = ofType("split").find((question) => question.word.id === word.id);

      expect(sameWord?.word.syllables).toHaveLength(answer);
    });
  });
});
