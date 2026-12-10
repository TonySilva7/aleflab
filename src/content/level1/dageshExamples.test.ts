import { describe, expect, it } from "vitest";
import { DAGESH_EXAMPLES } from "./dageshExamples";

const ofKind = (kind: string) => DAGESH_EXAMPLES.filter((example) => example.kind === kind);

describe("DAGESH_EXAMPLES", () => {
  it("has every one of the 17 chosen cases, none lost to a wrong position", () => {
    expect(DAGESH_EXAMPLES).toHaveLength(17);
  });

  it("covers the strong, the light and the soft letter", () => {
    expect([ofKind("forte").length, ofKind("leve").length, ofKind("suave").length]).toEqual([5, 9, 3]);
  });

  it("has a strong dagesh in a bgdkpt letter after a vowel, which is the case most often mistaken", () => {
    expect(ofKind("forte").some((example) => example.why.includes("Logo antes do"))).toBe(true);
  });

  it("shows the word before when it is what decides the answer", () => {
    const decided = DAGESH_EXAMPLES.filter((example) => example.why.includes("a palavra de antes"));

    expect(decided.length).toBeGreaterThanOrEqual(5);
    expect(decided.every((example) => example.previous !== undefined)).toBe(true);
  });

  it("has a unique id and a reason for each case", () => {
    expect(new Set(DAGESH_EXAMPLES.map((example) => example.id)).size).toBe(DAGESH_EXAMPLES.length);
    expect(DAGESH_EXAMPLES.every((example) => example.why.length > 20)).toBe(true);
  });

  it("cites where every word comes from", () => {
    expect(DAGESH_EXAMPLES.every((example) => /^(Gênesis \d+:\d+|Gesenius §13)$/.test(example.reference))).toBe(true);
  });

  it("does not mention a class", () => {
    expect(JSON.stringify(DAGESH_EXAMPLES).toLowerCase()).not.toMatch(/da aula|como vimos/);
  });
});
