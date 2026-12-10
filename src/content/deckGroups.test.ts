import { expect, it } from "vitest";
import { DECK_GROUPS } from "./deckGroups";

it("has one group per module with decks, in the order of the trail", () => {
  expect(DECK_GROUPS.map((group) => group.id)).toEqual([
    "alfabeto", "tipos-de-consoantes", "vogais", "marcadores", "silabas-e-guturais",
    "vocabulario", "artigo", "objeto-direto", "preposicoes", "conjuncoes", "genero-e-numero", "substantivos", "verbos", "raizes", "sintaxe",
    "analise-palavra-a-palavra",
  ]);
});

it("holds all of a module's decks", () => {
  const byId = new Map(DECK_GROUPS.map((group) => [group.id, group.decks.map((deck) => deck.id)]));

  expect(byId.get("alfabeto")).toEqual(["alphabet", "alphabet-finals"]);
  expect(byId.get("silabas-e-guturais")).toEqual(["vocabulary", "concepts"]);
  expect(byId.get("vocabulario")).toHaveLength(6);
});

it("does not mark a reviewed module as a draft", () => {
  expect(DECK_GROUPS.some((group) => group.isDraft)).toBe(false);
});
