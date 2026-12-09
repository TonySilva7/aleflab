import { describe, expect, it } from "vitest";
import { ALPHABET_GLYPHS } from "./alphabetRange";

describe("ALPHABET_GLYPHS", () => {
  it("has the 22 letters and the 5 final forms of the Hebrew block", () => {
    expect(ALPHABET_GLYPHS).toHaveLength(27);
  });

  it("runs from alef (U+05D0) to tav (U+05EA)", () => {
    expect(ALPHABET_GLYPHS[0].codePoint).toBe("U+05D0");
    expect(ALPHABET_GLYPHS[ALPHABET_GLYPHS.length - 1].codePoint).toBe("U+05EA");
  });

  it("contains only Hebrew letters, one character each", () => {
    expect(ALPHABET_GLYPHS.every(({ letter }) => /^[א-ת]$/.test(letter))).toBe(true);
  });
});
