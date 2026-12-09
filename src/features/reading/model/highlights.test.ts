import { describe, expect, it } from "vitest";
import { GENESIS_PASSAGES } from "@/content/passages/genesis1";
import type { PassageWord } from "@/features/hebrew/model/Passage";
import { highlightsOf } from "./highlights";
import { readingWords } from "./readingWords";

const verseFourteen = GENESIS_PASSAGES[1].verses[0];
const verseFifteen = GENESIS_PASSAGES[1].verses[1];
const words14 = readingWords(verseFourteen);
const words15 = readingWords(verseFifteen);
const ids = (word: PassageWord, maqef = false) =>
  highlightsOf(word, maqef).map((highlight) => highlight.id);

describe("highlightsOf, on the words of Gênesis 1:14-15 (spec table 6.4)", () => {
  it("marks the furtive patach in בִּרְקִיעַ and its preposition and the bet with dagesh", () => {
    expect(ids(words14[4].word)).toEqual(["preposicao", "patach-furtivo", "bet-dagesh"]);
  });

  it("tells the bet with a dagesh in 'ben' from the bet without it in 'uven'", () => {
    expect(ids(words14[7].word)).toContain("bet-dagesh");
    expect(ids(words14[9].word)).toEqual(expect.arrayContaining(["conjuncao", "bet-sem-dagesh"]));
    expect(ids(words14[9].word)).not.toContain("bet-dagesh");
  });

  it("marks the article in 'the heavens', 'the day' and 'the night'", () => {
    for (const index of [5, 8, 10]) expect(ids(words14[index].word)).toContain("artigo");
  });

  it("marks the lengthened article before a guttural in 'the earth'", () => {
    expect(ids(words15[6].word)).toEqual(["artigo", "gutural"]);
  });

  it("marks the hatef under a guttural in אֱלֹהִים and in וּלְמוֹעֲדִים", () => {
    expect(ids(words14[1].word)).toEqual(["gutural"]);
    expect(ids(words14[13].word)).toEqual(expect.arrayContaining(["gutural"]));
  });

  it("marks the maqef on the word that it joins to the next", () => {
    const joined = words15.find((item) => item.followedByMaqef);

    expect(joined && ids(joined.word, true)).toContain("maqef");
    expect(ids(words15[5].word)).not.toContain("maqef");
  });

  it("marks nothing in a plain word", () => {
    expect(ids(words14[2].word)).toEqual([]);
  });

  it("returns the highlights in priority order", () => {
    const order = [
      "artigo",
      "objeto-direto",
      "preposicao",
      "conjuncao",
      "gutural",
      "patach-furtivo",
      "bet-dagesh",
      "bet-sem-dagesh",
      "maqef",
    ];
    const all = [...words14, ...words15].map((item) => ids(item.word, item.followedByMaqef));

    expect(
      all.every((found) =>
        found.every(
          (id, position) =>
            position === 0 || order.indexOf(found[position - 1]) < order.indexOf(id),
        ),
      ),
    ).toBe(true);
  });
});
