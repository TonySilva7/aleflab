import { describe, expect, it } from "vitest";
import { rootLetters } from "./rootLetters";

describe("rootLetters", () => {
  it("drops the niqqud and keeps the consonants", () => {
    expect(rootLetters("הָיָה")).toBe("היה");
  });

  it("writes a final letter as its regular shape", () => {
    expect(rootLetters("הָלַךְ")).toBe("הלכ");
  });

  it("gives three letters for a three-letter root", () => {
    expect(rootLetters("אָמַר")).toHaveLength(3);
  });

  it("returns nothing when there are no Hebrew letters", () => {
    expect(rootLetters("abc")).toBe("");
  });
});
