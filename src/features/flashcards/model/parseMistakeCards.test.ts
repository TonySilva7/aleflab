import { describe, expect, it } from "vitest";
import { MISTAKES_DECK_ID } from "./mistakesDeck";
import { parseMistakeCards } from "./parseMistakeCards";
import { aCard } from "./testing/builders";

const valid = aCard({ id: "mistake-a", deckId: MISTAKES_DECK_ID });

describe("parseMistakeCards", () => {
  it("accepts valid cards", () => {
    expect(parseMistakeCards([valid])).toEqual([valid]);
  });

  it.each([null, undefined, "text", 42, {}])("returns no cards for %j", (raw) => {
    expect(parseMistakeCards(raw)).toEqual([]);
  });

  it("drops cards that are invalid or belong to another deck", () => {
    const raw = [
      valid,
      { ...valid, id: "" },
      { ...valid, id: "b", front: 3 },
      { ...valid, id: "c", kind: "other" },
      { ...valid, id: "d", deckId: "vocabulary" },
      "not a card",
    ];

    expect(parseMistakeCards(raw)).toEqual([valid]);
  });

  it("drops a repeated id", () => {
    expect(parseMistakeCards([valid, { ...valid, back: "other" }])).toEqual([valid]);
  });
});
