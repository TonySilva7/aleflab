import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { roleOf } from "@/features/hebrew/model/morphology";
import { GENESIS_PASSAGES } from "./genesis1";

const spec = readFileSync(join(process.cwd(), "docs/spec/aleflab-spec.md"), "utf8");
const words = GENESIS_PASSAGES.flatMap((passage) => passage.verses.flatMap((verse) => verse.words));

describe("GENESIS_PASSAGES", () => {
  it("has the three passages and 109 words", () => {
    expect(GENESIS_PASSAGES.map((passage) => passage.title)).toEqual(["Gênesis 1:1-5", "Gênesis 1:14-15", "Gênesis 1:26-27"]);
    expect(words).toHaveLength(109);
  });

  it("has unique word ids", () => {
    expect(new Set(words.map((word) => word.id)).size).toBe(words.length);
  });

  it("keeps every word equal to its parts joined", () => {
    expect(words.every((word) => word.parts.map((part) => part.text).join("") === word.text)).toBe(true);
  });

  it("has the same text as the verses of the spec (Gênesis 1:14-15)", () => {
    // The sources store the combining marks in a different order; Unicode treats them as equal.
    const normalized = (text: string) => text.normalize("NFC");
    const verses = GENESIS_PASSAGES.find((passage) => passage.id === "genesis-1-14-15")?.verses ?? [];

    for (const verse of verses) {
      const line = spec.split("\n").find((candidate) => candidate.startsWith(`- **v. ${verse.number}:**`)) ?? "";
      expect(normalized(verse.text)).toBe(normalized(line.split("**")[2].trim()));
    }
  });

  it("gives every noun, verb and adjective a Portuguese meaning", () => {
    const missing = words.filter((word) => {
      const main = word.parts.filter((part) => !part.morph.startsWith("S")).at(-1);
      return main !== undefined && ["substantivo", "verbo", "adjetivo"].includes(roleOf(main)) && !word.meaning;
    });

    expect(missing.map((word) => word.text)).toEqual([]);
  });

  it("splits Gênesis 1:1 into the parts the sources mark: preposition + noun, article + noun", () => {
    const verseOne = GENESIS_PASSAGES[0].verses[0];
    const roles = verseOne.words.map((word) => word.parts.map(roleOf));

    expect(roles[0]).toEqual(["preposicao", "substantivo"]);
    expect(roles[3]).toEqual(["objeto-direto"]);
    expect(roles[4]).toEqual(["artigo", "substantivo"]);
  });

  it("gives every word a reading made of the readings of its parts", () => {
    const mismatched = words.filter((word) => word.translit === "" || word.parts.map((part) => part.translit).join("") !== word.translit);

    expect(mismatched.map((word) => word.text)).toEqual([]);
  });

  it("reads the conjunction 'e' as u and the verse words as the spec does", () => {
    const byText = new Map(words.map((word) => [word.text.normalize("NFC"), word.translit]));
    const reading = (hebrew: string) => byText.get(hebrew.normalize("NFC"));

    expect(reading(spec.split(" ").find((token) => token.startsWith("\u05D5\u05BC\u05D1\u05B5")) ?? "")).toBe("uven");
  });
});
