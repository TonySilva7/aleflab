import { describe, expect, it } from "vitest";
import type { Answer } from "./Answer";
import { correctAnswerOf, isCorrect, promptOf } from "./questionBehavior";
import { aCountVowels, aMcq, aSplit, aSyllabifiedWord, aTrueFalse } from "./testing/builders";

describe("isCorrect", () => {
  it("checks the chosen option of a multiple choice question", () => {
    const question = aMcq({ answer: 1 });

    expect(isCorrect(question, { type: "mcq", choice: 1 })).toBe(true);
    expect(isCorrect(question, { type: "mcq", choice: 0 })).toBe(false);
  });

  it("checks a true/false answer", () => {
    const question = aTrueFalse({ answer: false });

    expect(isCorrect(question, { type: "tf", value: false })).toBe(true);
    expect(isCorrect(question, { type: "tf", value: true })).toBe(false);
  });

  it("checks the number of vowels", () => {
    const question = aCountVowels({ answer: 3 });

    expect(isCorrect(question, { type: "count-vowels", count: 3 })).toBe(true);
    expect(isCorrect(question, { type: "count-vowels", count: 2 })).toBe(false);
  });

  describe("split", () => {
    const question = aSplit();

    it("accepts exactly the curated syllable breaks", () => {
      expect(isCorrect(question, { type: "split", cuts: [1] })).toBe(true);
    });

    it.each([[[]], [[2]], [[1, 2]]])("rejects the cuts %j", (cuts) => {
      expect(isCorrect(question, { type: "split", cuts })).toBe(false);
    });

    it("does not depend on the order in which the cuts were marked", () => {
      const threeSyllables = aSplit({
        word: {
          ...aSyllabifiedWord(),
          syllables: [
            ...aSyllabifiedWord().syllables,
            { text: "ד", translit: "d", kind: "fechada" },
          ],
        },
      });

      expect(isCorrect(threeSyllables, { type: "split", cuts: [3, 1] })).toBe(true);
    });
  });

  it("never accepts an answer of another type", () => {
    const answers: Answer[] = [
      { type: "tf", value: true },
      { type: "count-vowels", count: 1 },
    ];

    expect(answers.some((answer) => isCorrect(aMcq({ answer: 1 }), answer))).toBe(false);
  });
});

describe("promptOf", () => {
  it("uses the prompt of choice questions", () => {
    expect(promptOf(aMcq({ prompt: "Which one?" }))).toBe("Which one?");
    expect(promptOf(aTrueFalse({ prompt: "Is it so?" }))).toBe("Is it so?");
  });

  it("mentions the Hebrew word in word exercises", () => {
    const word = aSyllabifiedWord();

    expect(promptOf(aSplit())).toContain(word.hebrew);
    expect(promptOf(aCountVowels())).toContain(word.hebrew);
  });
});

describe("correctAnswerOf", () => {
  it("returns the text of the correct option", () => {
    expect(correctAnswerOf(aMcq({ options: ["A", "B", "C"], answer: 2 }))).toBe("C");
  });

  it("writes true/false in Portuguese", () => {
    expect(correctAnswerOf(aTrueFalse({ answer: true }))).toBe("Verdadeiro");
    expect(correctAnswerOf(aTrueFalse({ answer: false }))).toBe("Falso");
  });

  it("shows the syllables and their kinds for a split exercise", () => {
    expect(correctAnswerOf(aSplit())).toBe("a·bag (aberta + fechada)");
  });

  it("shows the number of vowels", () => {
    expect(correctAnswerOf(aCountVowels({ answer: 3 }))).toBe("3");
  });
});
