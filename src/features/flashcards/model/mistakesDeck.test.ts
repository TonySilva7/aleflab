import { describe, expect, it } from "vitest";
import { buildMistakesDeck, MISTAKES_DECK_ID, mergeMistakeCards } from "./mistakesDeck";
import { aCard } from "./testing/builders";

describe("buildMistakesDeck", () => {
  it("is the 'Meus erros' deck with the given cards", () => {
    const cards = [aCard({ id: "mistake-a", deckId: MISTAKES_DECK_ID })];

    expect(buildMistakesDeck(cards)).toMatchObject({
      id: MISTAKES_DECK_ID,
      title: "Meus erros",
      cards,
    });
  });
});

describe("mergeMistakeCards", () => {
  it("appends new cards after the existing ones", () => {
    const merged = mergeMistakeCards([aCard({ id: "a" })], [aCard({ id: "b" })]);

    expect(merged.map((card) => card.id)).toEqual(["a", "b"]);
  });

  it("keeps the existing card when the same id arrives again", () => {
    const existing = aCard({ id: "a", back: "original" });

    const merged = mergeMistakeCards([existing], [aCard({ id: "a", back: "new text" })]);

    expect(merged).toEqual([existing]);
  });

  it("does not modify its inputs", () => {
    const existing = Object.freeze([aCard({ id: "a" })]);

    expect(() => mergeMistakeCards(existing, [aCard({ id: "b" })])).not.toThrow();
  });
});
