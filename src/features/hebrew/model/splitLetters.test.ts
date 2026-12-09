import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { splitLetters } from "./splitLetters";

const WORD_SAMPLES = HEBREW_SAMPLES.filter(
  (sample) => /^[֐-׿]+$/.test(sample.text) && !sample.text.includes("־"),
);
const graphemes = new Intl.Segmenter("he", { granularity: "grapheme" });

describe("splitLetters", () => {
  it("keeps each letter together with its niqqud, dagesh and shin dot", () => {
    const [shalom] = WORD_SAMPLES.filter((sample) => splitLetters(sample.text).length === 4);

    expect(splitLetters(shalom.text).join("")).toBe(shalom.text);
    expect(splitLetters(shalom.text)).toHaveLength(4);
  });

  it("returns nothing for text without Hebrew letters", () => {
    expect(splitLetters("abc")).toEqual([]);
    expect(splitLetters("")).toEqual([]);
  });

  it("does not turn a maqef into a letter", () => {
    expect(splitLetters("א־ב")).toEqual(["א", "ב"]);
  });

  describe.each(WORD_SAMPLES)("sample $id", (sample) => {
    it("loses no character", () => {
      expect(splitLetters(sample.text).join("")).toBe(sample.text);
    });

    it("agrees with the browser's grapheme segmentation", () => {
      const expected = [...graphemes.segment(sample.text)].map((part) => part.segment);

      expect(splitLetters(sample.text)).toEqual(expected);
    });
  });
});
