import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { isHebrewOnly } from "./isHebrewOnly";

describe("isHebrewOnly", () => {
  it("is true for a Hebrew word with its signs", () => {
    expect(isHebrewOnly(HEBREW_SAMPLES[0].text)).toBe(true);
  });

  it("is true for a sign on a dotted circle", () => {
    expect(isHebrewOnly("◌ָ")).toBe(true);
  });

  it.each(["", "kamatz", "א e ב", "א "])("is false for %j", (text) => {
    expect(isHebrewOnly(text)).toBe(false);
  });
});
