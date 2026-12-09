import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DECKS, findDeck } from "./index";

const spec = readFileSync(join(process.cwd(), "docs/spec/aleflab-spec.md"), "utf8");
const HEBREW_RUN = /[֐-׿]+/g;

describe.each(DECKS)("deck $id", (deck) => {
  it("has cards", () => {
    expect(deck.cards.length).toBeGreaterThan(0);
  });

  it("has unique card ids that belong to the deck", () => {
    const ids = deck.cards.map((card) => card.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(deck.cards.every((card) => card.deckId === deck.id)).toBe(true);
  });

  it("has a front and a back on every card", () => {
    expect(deck.cards.every((card) => card.front.trim() !== "" && card.back.trim() !== "")).toBe(true);
  });

  it("uses only Hebrew words that appear verbatim in the spec", () => {
    const hebrewWords = deck.cards.flatMap((card) => `${card.front} ${card.back}`.match(HEBREW_RUN) ?? []);

    const missing = hebrewWords.filter((word) => !spec.includes(word));

    expect(missing).toEqual([]);
  });
});

describe("vocabulary deck", () => {
  it("has the 18 words of the spec", () => {
    expect(findDeck("vocabulary")?.cards).toHaveLength(18);
  });

  it("shows a Hebrew word on the front of every card", () => {
    const fronts = findDeck("vocabulary")?.cards.map((card) => card.front) ?? [];

    expect(fronts.every((front) => /^[֐-׿]+$/.test(front))).toBe(true);
  });
});

describe("DECKS", () => {
  it("has unique deck ids and card ids across decks", () => {
    const cardIds = DECKS.flatMap((deck) => deck.cards.map((card) => card.id));

    expect(new Set(DECKS.map((deck) => deck.id)).size).toBe(DECKS.length);
    expect(new Set(cardIds).size).toBe(cardIds.length);
  });

  it("finds a deck by id and returns undefined for an unknown one", () => {
    expect(findDeck("concepts")?.title).toBe("Conceitos");
    expect(findDeck("nope")).toBeUndefined();
  });
});
