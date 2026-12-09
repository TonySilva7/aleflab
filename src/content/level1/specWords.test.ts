import { describe, expect, it } from "vitest";
import { splitLetters } from "@/features/hebrew/model/splitLetters";
import { GAVOAH, SPEC_WORDS } from "./specWords";

const DAGESH = "\u05BC";
const SHIN_DOT = "\u05C1";
const MAQEF = "\u05BE";
const HE = "\u05D4";

describe("SPEC_WORDS", () => {
  it("finds every quoted word", () => {
    expect([...Object.values(SPEC_WORDS), GAVOAH].every((word) => word.length > 0)).toBe(true);
  });

  it("has a dagesh in the bet of 'ben' and none in the bet of 'uven', as the lesson says", () => {
    const [firstOfBen] = splitLetters(SPEC_WORDS.ben);
    const [, secondOfUven] = splitLetters(SPEC_WORDS.uven);

    expect(firstOfBen).toContain(DAGESH);
    expect(secondOfUven).not.toContain(DAGESH);
  });

  it("has a dagesh in the shin of 'hashamayim' (dagesh forte)", () => {
    const shin = splitLetters(SPEC_WORDS.hashamayim).find((letter) => letter.includes(SHIN_DOT));

    expect(shin).toContain(DAGESH);
  });

  it("joins two words with a maqef", () => {
    expect(SPEC_WORDS.alHaaretz).toContain(MAQEF);
  });

  it("ends 'gavoah' with a he that has a mapik", () => {
    const letters = splitLetters(GAVOAH);
    const last = letters[letters.length - 1];

    expect(last.startsWith(HE)).toBe(true);
    expect(last).toContain(DAGESH);
  });
});
