import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DECKS, findDeck } from "./index";

const spec = readFileSync(join(process.cwd(), "docs/spec/aleflab-spec.md"), "utf8");
const HEBREW_RUN = /[֐-׿]+/g;
/** Decks written from the spec text. The others are built from Unicode code points (see level1Decks). */
const SPEC_DECK_IDS = ["vocabulary", "concepts"];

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

  it.runIf(SPEC_DECK_IDS.includes(deck.id))("uses only Hebrew words that appear verbatim in the spec", () => {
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

const LEVEL1_IDS = ["alphabet", "alphabet-finals", "consonant-families", "begadkefat-sounds", "vowel-signs", "markers", "dagesh-context"];
const LEVEL2_IDS = ["vocab-pessoas", "vocab-natureza", "vocab-corpo", "vocab-lugares", "vocab-ideias", "vocab-acoes", "article", "object-marker", "prepositions", "conjunctions", "gender-number"];
const LEVEL3_IDS = ["noun-states", "construct-chains", "verb-forms", "roots", "verbal-clauses"];
const LEVEL4_IDS = ["passage-words"];
const builtDecks = DECKS.filter((deck) => !SPEC_DECK_IDS.includes(deck.id));

describe("decks built from the Level 1 and Level 2 data", () => {
  it("exist, in the order of the trail", () => {
    expect(builtDecks.map((deck) => deck.id)).toEqual([...LEVEL1_IDS, ...LEVEL2_IDS, ...LEVEL3_IDS, ...LEVEL4_IDS]);
  });

  it("show only Hebrew letters, signs, spaces and the dotted circle on the front of the word cards", () => {
    const fronts = builtDecks.flatMap((deck) => deck.cards.filter((card) => card.kind === "vocab").map((card) => card.front));

    expect(fronts.every((front) => /^[\u0590-\u05FF\u25CC ]+$/.test(front))).toBe(true);
  });

  it("has the 22 letters, 5 final forms and 7 markers", () => {
    const sizeOf = (id: string) => DECKS.find((deck) => deck.id === id)?.cards.length;

    expect([sizeOf("alphabet"), sizeOf("alphabet-finals"), sizeOf("markers")]).toEqual([22, 5, 7]);
  });

  it("has the 100 vocabulary words, spread over six decks", () => {
    const vocabulary = DECKS.filter((deck) => deck.id.startsWith("vocab-"));

    expect(vocabulary).toHaveLength(6);
    expect(vocabulary.reduce((total, deck) => total + deck.cards.length, 0)).toBe(100);
  });

  // The object marker deck is small because the passages have few occurrences; it grows with them.
  it("gives the particle and grammar decks enough cards to study", () => {
    const sizeOf = (id: string) => DECKS.find((deck) => deck.id === id)?.cards.length ?? 0;

    expect(["article", "object-marker", "prepositions", "conjunctions", "gender-number", "noun-states", "construct-chains", "verb-forms", "roots", "verbal-clauses"].every((id) => sizeOf(id) >= 4)).toBe(true);
  });

  it("explains every card in Portuguese, never leaving the back empty", () => {
    expect(builtDecks.every((deck) => deck.cards.every((card) => card.back.trim().length > 3))).toBe(true);
  });
});

describe("the dagesh cards", () => {
  const dagesh = DECKS.find((deck) => deck.id === "dagesh-context");
  const markers = DECKS.find((deck) => deck.id === "markers");

  it("name the letter and the neighbors on the front, so the answer can be worked out", () => {
    expect(dagesh?.cards.length).toBe(17);
    expect(dagesh?.cards.every((card) => card.front.includes("Olhe a letra"))).toBe(true);
    expect(dagesh?.cards.filter((card) => card.front.includes("A palavra de antes é")).length).toBeGreaterThanOrEqual(5);
  });

  it("never ask about the two dageshes by showing the same dot twice", () => {
    const cards = markers?.cards.filter((card) => card.id.startsWith("markers-dagesh")) ?? [];

    expect(cards.map((card) => card.id)).toEqual(["markers-dagesh-forte", "markers-dagesh-leve"]);
    expect(new Set(cards.map((card) => card.front)).size).toBe(2);
    expect(cards.every((card) => card.kind === "concept")).toBe(true);
  });
});

describe("the verb deck", () => {
  it("has a recording on every card, since each of the 17 forms was recorded", () => {
    const verbs = DECKS.find((deck) => deck.id === "verb-forms");

    expect(verbs?.cards).toHaveLength(17);
    expect(verbs?.cards.every((card) => card.audio?.startsWith("verbs/"))).toBe(true);
  });
});

describe("the decks of nouns of Genesis", () => {
  it("play the recording on the cards of the words that have one, and only on those", () => {
    const cards = DECKS.filter((deck) => ["article", "gender-number", "noun-states", "passage-words"].includes(deck.id)).flatMap((deck) => deck.cards);
    const withAudio = cards.filter((card) => card.audio);

    expect(withAudio.length).toBeGreaterThanOrEqual(14);
    expect(withAudio.every((card) => card.audio?.startsWith("nouns/") || card.audio?.startsWith("verbs/"))).toBe(true);
    expect(cards.filter((card) => card.back.startsWith("elohim")).every((card) => card.audio === undefined)).toBe(true);
  });
});

describe("the vocabulary decks", () => {
  it("play a recording on every card, since all 100 words were recorded", () => {
    const cards = DECKS.filter((deck) => deck.id.startsWith("vocab-")).flatMap((deck) => deck.cards);

    expect(cards).toHaveLength(100);
    expect(cards.every((card) => card.audio?.startsWith("vocabulary/H"))).toBe(true);
  });
});
