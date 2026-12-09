import { describe, expect, it } from "vitest";
import { roleOf } from "@/features/hebrew/model/morphology";
import { firstMeaning, mainPart, partWithRole, PASSAGE_WORDS, uniqueByText, wordsWithRole } from "./words";

describe("passage words", () => {
  it("lists every word of the passages in reading order", () => {
    expect(PASSAGE_WORDS).toHaveLength(109);
    expect(PASSAGE_WORDS[0].reference).toBe("Gênesis 1:1");
  });

  it("tells what follows each word in its verse, and nothing after the last one", () => {
    expect(PASSAGE_WORDS[0].next?.text).toBe(PASSAGE_WORDS[1].word.text);
    const last = PASSAGE_WORDS.filter((item) => item.reference === "Gênesis 1:1").at(-1);
    expect(last?.next).toBeUndefined();
  });

  it("finds the main part, skipping a pronominal suffix", () => {
    const withSuffix = PASSAGE_WORDS.find(({ word }) => word.parts.some((part) => roleOf(part) === "sufixo"));

    expect(withSuffix && roleOf(mainPart(withSuffix.word)!)).not.toBe("sufixo");
  });

  it("finds the article, the object marker and the conjunction in Gênesis 1:1", () => {
    const verseOne = PASSAGE_WORDS.filter((item) => item.reference === "Gênesis 1:1").map((item) => item.word);

    expect(verseOne.some((word) => partWithRole(word, "artigo"))).toBe(true);
    expect(verseOne.some((word) => partWithRole(word, "objeto-direto"))).toBe(true);
    expect(verseOne.some((word) => partWithRole(word, "conjuncao"))).toBe(true);
  });

  it("keeps the first alternative of a meaning", () => {
    expect(firstMeaning("brilhar; iluminar")).toBe("brilhar");
    expect(firstMeaning("luz")).toBe("luz");
    expect(firstMeaning(undefined)).toBeUndefined();
  });

  it("returns each spelling once", () => {
    const articles = wordsWithRole("artigo");

    expect(new Set(articles.map(({ word }) => word.text)).size).toBe(articles.length);
    expect(uniqueByText([...articles, ...articles])).toHaveLength(articles.length);
  });
});
