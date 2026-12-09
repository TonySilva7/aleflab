import { describe, expect, it } from "vitest";
import { syllableBreaks } from "./syllableBreaks";
import type { Syllable } from "./Word";

const aSyllable = (text: string): Syllable => ({ text, translit: "x", kind: "fechada" });

describe("syllableBreaks", () => {
  it("has no break for a one-syllable word", () => {
    expect(syllableBreaks([aSyllable("אָב")])).toEqual([]);
  });

  it("counts letters, not characters, so niqqud does not shift the breaks", () => {
    const syllables = [aSyllable("אָ"), aSyllable("בָ"), aSyllable("ג")];

    expect(syllableBreaks(syllables)).toEqual([1, 2]);
  });

  it("accumulates the letters of earlier syllables", () => {
    const twoLetters = aSyllable("אָבָ");

    expect(syllableBreaks([twoLetters, twoLetters, aSyllable("ג")])).toEqual([2, 4]);
  });
});
