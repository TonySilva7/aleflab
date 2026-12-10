import { describe, expect, it } from "vitest";
import { GENESIS_PASSAGES } from "@/content/passages/genesis1";
import { dageshVerdicts, endsWithoutVowel, softLetters } from "./dagesh";

const BET = String.fromCodePoint(0x05d1);
const DALET = String.fromCodePoint(0x05d3);
const YOD = String.fromCodePoint(0x05d9);

const words = GENESIS_PASSAGES.flatMap((passage) => passage.verses.flatMap((verse) => verse.words));
const wordNamed = (translit: string) => {
  const found = words.find((word) => word.translit === translit);
  if (!found) throw new Error(`No word read "${translit}"`);
  return found.text;
};

describe("dageshVerdicts", () => {
  it("calls a dagesh in a letter that is not bgdkpt strong, since only a strong one is possible there", () => {
    expect(dageshVerdicts(wordNamed("hashamayim"))).toMatchObject([
      { kind: "forte", reason: "not-bgdkpt" },
    ]);
  });

  it("calls the dagesh of the first letter of a verse light", () => {
    expect(dageshVerdicts(wordNamed("bereshit"))).toMatchObject([
      { kind: "leve", reason: "text-start" },
    ]);
  });

  it("calls the dagesh at the start of a word light when the word before ends in a consonant with no vowel", () => {
    const verdicts = dageshVerdicts(wordNamed("bara"), { previousWord: wordNamed("bereshit") });

    expect(verdicts).toMatchObject([{ kind: "leve", reason: "word-start-after-consonant" }]);
  });

  it("does not guess when the word before ends in a vowel, because then the dagesh depends on the accent", () => {
    expect(dageshVerdicts(wordNamed("bara"), { previousWord: wordNamed("unekeva") })).toEqual([]);
  });

  it("calls a dagesh light when the letter before has only a shevá at rest", () => {
    const verdicts = dageshVerdicts(wordNamed("lehavdil"));

    expect(verdicts).toMatchObject([{ kind: "leve", reason: "after-silent-sheva", letter: DALET }]);
  });

  it("tells the strong and the light dagesh of one word apart", () => {
    const kinds = dageshVerdicts(wordNamed("vayavdel")).map(
      (verdict) => `${verdict.letter}:${verdict.kind}`,
    );

    expect(kinds).toEqual([`${YOD}:forte`, `${DALET}:leve`]);
  });

  it("does not take the dot of a shureq for a dagesh", () => {
    expect(dageshVerdicts(wordNamed("uven"))).toEqual([]);
  });

  it("leaves out the bet with shevá after a vowel, a special case of the grammar", () => {
    expect(dageshVerdicts(wordNamed("uvabehema"))).toEqual([]);
  });
});

describe("endsWithoutVowel", () => {
  it("is true for a word that ends in a consonant with no vowel", () => {
    expect(endsWithoutVowel(wordNamed("bereshit"))).toBe(true);
  });

  it("is false for a word that ends in a vowel letter", () => {
    expect(endsWithoutVowel(wordNamed("unekeva"))).toBe(false);
  });
});

describe("softLetters", () => {
  it("finds the bet without dagesh that follows a vowel", () => {
    expect(softLetters(wordNamed("tov"))).toEqual([{ letter: BET }]);
  });

  it('counts a shureq as a vowel, so the bet of "and between" is soft', () => {
    expect(softLetters(wordNamed("uven"))).toEqual([{ letter: BET }]);
  });

  it("finds nothing in a word whose bgdkpt letters have a dagesh", () => {
    expect(softLetters(wordNamed("bereshit"))).toEqual([]);
  });
});
