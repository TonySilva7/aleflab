import { describe, expect, it } from "vitest";
import { GENESIS_PASSAGES } from "@/content/passages/genesis1";
import { readingWords } from "./readingWords";

const verse = (id: string, number: number) =>
  GENESIS_PASSAGES.find((passage) => passage.id === id)?.verses.find(
    (candidate) => candidate.number === number,
  );

describe("readingWords", () => {
  const verse15 = verse("genesis-1-14-15", 15);

  it("marks the words that a maqef joins to the next one (Gênesis 1:15)", () => {
    const words = readingWords(verse15!);
    const joined = words.filter((item) => item.followedByMaqef).map((item) => item.word.translit);

    expect(joined).toEqual(["al", "vaihi"]);
  });

  it("marks only the last word as the end of the verse", () => {
    const words = readingWords(verse15!);

    expect(words.filter((item) => item.endsVerse)).toHaveLength(1);
    expect(words[words.length - 1].endsVerse).toBe(true);
  });

  it("returns every word of the verse in order", () => {
    const words = readingWords(verse15!);

    expect(words.map((item) => item.word.id)).toEqual(verse15!.words.map((word) => word.id));
  });

  it("finds no maqef in a verse that has none (Gênesis 1:14)", () => {
    expect(readingWords(verse("genesis-1-14-15", 14)!).some((item) => item.followedByMaqef)).toBe(
      false,
    );
  });
});
