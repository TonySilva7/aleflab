import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { VOCABULARY_DECKS } from "../decks/level2Decks";
import { VOCABULARY_PICTURES_QUIZ, VOCABULARY_QUIZ } from "../quiz/level2Quizzes";
import { VOCABULARY_WORDS } from "./vocabulary";
import { WORD_VISUALS, visualOf } from "./visuals";

const fileOf = (code: string) => join(process.cwd(), "public", "emoji", `${code}.svg`);

describe("WORD_VISUALS", () => {
  it("only points at words of the vocabulary", () => {
    const ids = VOCABULARY_WORDS.map((word) => word.id);

    expect(Object.keys(WORD_VISUALS).every((id) => ids.includes(id))).toBe(true);
  });

  it("only uses pictures that exist in public/emoji", () => {
    expect(Object.values(WORD_VISUALS).every((code) => existsSync(fileOf(code)))).toBe(true);
  });

  it("keeps the license of the pictures next to them", () => {
    expect(existsSync(join(process.cwd(), "public", "emoji", "LICENSE-GRAPHICS.txt"))).toBe(true);
  });

  it("never pictures God, nor the ideas that a picture would teach wrongly", () => {
    const withoutPicture = ["H430", "H1", "H251", "H113", "H5650", "H5030", "H3548", "H2617", "H6944", "H3605", "H5315"];

    expect(withoutPicture.map(visualOf)).toEqual(withoutPicture.map(() => undefined));
  });

  it("pictures a good part of the 100 words, but not all of them", () => {
    const count = Object.keys(WORD_VISUALS).length;

    expect(count).toBeGreaterThan(40);
    expect(count).toBeLessThan(VOCABULARY_WORDS.length);
  });
});

describe("pictures in the vocabulary content", () => {
  it("shows the picture on the back of the cards of the words that have one", () => {
    const cards = VOCABULARY_DECKS.flatMap((deck) => deck.cards);

    expect(cards.filter((card) => card.visual).length).toBe(Object.keys(WORD_VISUALS).length);
    expect(cards.find((card) => card.id.endsWith("H430"))?.visual).toBeUndefined();
  });

  it("only shows the picture of the word quiz after the answer, so that it does not give the answer away", () => {
    const shown = VOCABULARY_QUIZ.questions.flatMap((question) => (question.type === "mcq" && question.visual ? [question.visual.show] : []));

    expect(shown.length).toBeGreaterThan(0);
    expect(shown.every((when) => when === "feedback")).toBe(true);
  });

  it("asks in the picture quiz for the Hebrew word, with a picture and 4 options, one of them right", () => {
    const questions = VOCABULARY_PICTURES_QUIZ.questions.flatMap((question) => (question.type === "mcq" ? [question] : []));

    expect(questions).toHaveLength(15);
    expect(questions.every((question) => question.visual?.show === "prompt" && question.options.length === 4)).toBe(true);
    expect(questions.every((question) => question.cardPrompt?.startsWith("Qual é a palavra em hebraico para"))).toBe(true);
  });

  it("never offers, as a wrong option, a word whose picture is the same as the right one", () => {
    const hebrewOfCode = (code: string) => VOCABULARY_WORDS.filter((word) => visualOf(word.id) === code).map((word) => word.hebrew);
    const questions = VOCABULARY_PICTURES_QUIZ.questions.flatMap((question) => (question.type === "mcq" && question.visual ? [question] : []));

    for (const question of questions) {
      const sameAsRight = hebrewOfCode(question.visual!.code).filter((hebrew) => hebrew !== question.options[question.answer]);
      expect(question.options.some((option) => sameAsRight.includes(option))).toBe(false);
    }
  });
});
