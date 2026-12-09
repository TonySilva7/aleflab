import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { splitLetters } from "@/features/hebrew/model/splitLetters";
import { stripPoints } from "./stripPoints";

describe("stripPoints", () => {
  it("leaves only the consonants of a word", () => {
    const [word] = HEBREW_SAMPLES;

    expect(stripPoints(word.text)).toBe(
      splitLetters(word.text)
        .map((letter) => letter[0])
        .join(""),
    );
  });

  it("keeps the maqef and the sof pasuk", () => {
    expect(stripPoints("אַ־בָ׃")).toBe("א־ב׃");
  });

  it("does not change text that has no points", () => {
    expect(stripPoints("abc אב")).toBe("abc אב");
  });

  it("removes the dagesh and the shin dot too", () => {
    expect(stripPoints("שּׁ")).toBe("ש");
  });
});
