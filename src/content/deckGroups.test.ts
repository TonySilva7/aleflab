import { expect, it } from "vitest";
import { DECK_GROUPS } from "./deckGroups";

it("has one group per module with decks, holding all of the module's decks", () => {
  expect(DECK_GROUPS.map((group) => group.id)).toEqual(["silabas-e-guturais"]);
  expect(DECK_GROUPS[0].decks.map((deck) => deck.id)).toEqual(["vocabulary", "concepts"]);
});

it("marks the syllables module as a draft until it is reviewed", () => {
  expect(DECK_GROUPS[0].isDraft).toBe(true);
});
