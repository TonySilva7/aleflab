import { describe, expect, it } from "vitest";
import { CARD_KINDS } from "./Card";
import { hasHebrewFront } from "./hasHebrewFront";
import { aCard } from "./testing/builders";

describe("hasHebrewFront", () => {
  it("is true for vocabulary cards", () => {
    expect(hasHebrewFront(aCard({ kind: "vocab" }))).toBe(true);
  });

  it("is false for concept cards, whose front is a question", () => {
    expect(hasHebrewFront(aCard({ kind: "concept" }))).toBe(false);
  });

  it("keeps the kind values already saved in the browser", () => {
    expect(CARD_KINDS).toEqual(expect.arrayContaining(["vocab", "concept"]));
  });
});
