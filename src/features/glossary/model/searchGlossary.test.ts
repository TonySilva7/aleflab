import { describe, expect, it } from "vitest";
import type { GlossaryTerm } from "./GlossaryTerm";
import { searchGlossary, sortGlossary } from "./searchGlossary";

const term = (id: string, name: string, definition: string): GlossaryTerm => ({
  id,
  term: name,
  definition,
  moduleId: "m",
});

const terms = [
  term("a", "Sílaba aberta", "Termina em vogal."),
  term("b", "Sílaba fechada", "Termina em consoante."),
  term("c", "Maqef", "Um tracinho que liga duas palavras."),
];

describe("searchGlossary", () => {
  it("returns every term for an empty search", () => {
    expect(searchGlossary(terms, "")).toEqual(terms);
    expect(searchGlossary(terms, "   ")).toEqual(terms);
  });

  it("finds a term by its name, ignoring case and accents", () => {
    expect(searchGlossary(terms, "SILABA").map((found) => found.id)).toEqual(["a", "b"]);
  });

  it("finds a term by a word of its definition", () => {
    expect(searchGlossary(terms, "tracinho").map((found) => found.id)).toEqual(["c"]);
  });

  it("returns nothing when there is no match", () => {
    expect(searchGlossary(terms, "xyz")).toEqual([]);
  });

  it("keeps Hebrew signs in the search", () => {
    const hebrew = [term("h", "Letra", "A letra אָ é um alef com kamatz.")];

    expect(searchGlossary(hebrew, "אָ")).toHaveLength(1);
    expect(searchGlossary(hebrew, "אַ")).toHaveLength(0);
  });
});

describe("sortGlossary", () => {
  it("sorts in Portuguese alphabetical order without changing the original list", () => {
    const original = [term("1", "Zeta", "z"), term("2", "Álef", "a"), term("3", "beta", "b")];

    expect(sortGlossary(original).map((found) => found.id)).toEqual(["2", "3", "1"]);
    expect(original.map((found) => found.id)).toEqual(["1", "2", "3"]);
  });
});
