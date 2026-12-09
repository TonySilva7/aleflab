import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { splitHebrewRuns } from "./splitHebrewRuns";

describe("splitHebrewRuns", () => {
  it("returns a single 'other' segment for text without Hebrew", () => {
    expect(splitHebrewRuns("Olá, mundo")).toEqual([{ kind: "other", text: "Olá, mundo" }]);
  });

  it("separates a Hebrew word from the Portuguese around it", () => {
    const [word] = HEBREW_SAMPLES;

    expect(splitHebrewRuns(`A palavra ${word.text} significa pai.`)).toEqual([
      { kind: "other", text: "A palavra " },
      { kind: "hebrew", text: word.text },
      { kind: "other", text: " significa pai." },
    ]);
  });

  it("starts and ends with Hebrew when the text does", () => {
    const [first, second] = HEBREW_SAMPLES;

    const segments = splitHebrewRuns(`${first.text} e ${second.text}`);

    expect(segments.map((segment) => segment.kind)).toEqual(["hebrew", "other", "hebrew"]);
  });

  it("keeps the maqef inside the Hebrew run", () => {
    const withMaqef = HEBREW_SAMPLES.find((sample) => sample.text.includes("־"));
    const text = withMaqef?.text ?? "";

    expect(splitHebrewRuns(text).filter((segment) => segment.kind === "hebrew")).toHaveLength(
      text.split(/\s+/).length,
    );
  });

  it("never loses or changes a character", () => {
    const text = `Veja ${HEBREW_SAMPLES.map((sample) => sample.text).join(" ")} (fim)`;

    expect(
      splitHebrewRuns(text)
        .map((segment) => segment.text)
        .join(""),
    ).toBe(text);
  });

  it("returns nothing for an empty string", () => {
    expect(splitHebrewRuns("")).toEqual([]);
  });

  it("keeps a sign together with its dotted circle in one Hebrew run", () => {
    const sign = "\u25CC\u05B8";

    expect(splitHebrewRuns(`o ${sign} aqui`)).toEqual([
      { kind: "other", text: "o " },
      { kind: "hebrew", text: sign },
      { kind: "other", text: " aqui" },
    ]);
  });
});
