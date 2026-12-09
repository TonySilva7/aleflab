import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GENESIS_PASSAGES } from "../passages/genesis1";
import { READING_NOTES } from "./notes";
import { PASSAGE_TRANSLATIONS } from "./translations";

const spec = readFileSync(join(process.cwd(), "docs/spec/aleflab-spec.md"), "utf8");

describe("reading content", () => {
  it("has a translation that is exactly the one of the spec", () => {
    expect(spec).toContain(PASSAGE_TRANSLATIONS["genesis-1-14-15"]);
  });

  it("only has translations for passages that exist", () => {
    const ids = GENESIS_PASSAGES.map((passage) => passage.id);

    expect(Object.keys(PASSAGE_TRANSLATIONS).every((id) => ids.includes(id))).toBe(true);
  });

  it("points every note at a word that exists", () => {
    const wordOf = (note: (typeof READING_NOTES)[number]) =>
      GENESIS_PASSAGES.find((passage) => passage.id === note.passageId)?.verses.find((verse) => verse.number === note.verse)?.words[note.wordIndex];

    expect(READING_NOTES.every((note) => wordOf(note) !== undefined)).toBe(true);
  });

  it("has at most one note per word", () => {
    const keys = READING_NOTES.map((note) => `${note.passageId}/${note.verse}/${note.wordIndex}`);

    expect(new Set(keys).size).toBe(keys.length);
  });

  it("writes every note as plain language and never points to a class", () => {
    expect(READING_NOTES.every((note) => note.note.length > 15)).toBe(true);
    expect(JSON.stringify(READING_NOTES).toLowerCase()).not.toMatch(/da aula|como vimos/);
  });
});
