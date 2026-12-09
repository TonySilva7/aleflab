import { describe, expect, it } from "vitest";
import { describePart, nounAgreement, nounState, roleOf, verbForm } from "./morphology";
import type { WordPart } from "./Passage";

const part = (morph: string): WordPart => ({ text: "x", translit: "x", lemma: "1", morph });

describe("roleOf", () => {
  it.each([
    ["C", "conjuncao"],
    ["R", "preposicao"],
    ["Rd", "preposicao"],
    ["Td", "artigo"],
    ["To", "objeto-direto"],
    ["Ncmpa", "substantivo"],
    ["Vqw3ms", "verbo"],
    ["Aamsa", "adjetivo"],
    ["Pp3ms", "pronome"],
    ["D", "adverbio"],
    ["Sp1cp", "sufixo"],
    ["Tr", "particula"],
  ])("tells that %s is a %s", (morph, role) => {
    expect(roleOf(part(morph))).toBe(role);
  });
});

describe("describePart", () => {
  it("describes a noun with its type, gender, number and state (Gênesis 1:14, מְאֹרֹת)", () => {
    expect(describePart(part("Ncmpa"))).toBe("substantivo · comum · masculino · plural · absoluto");
  });

  it("describes a construct noun", () => {
    expect(describePart(part("Ncmsc"))).toBe(
      "substantivo · comum · masculino · singular · construto",
    );
  });

  it("describes a finite verb: stem, form, person, gender and number", () => {
    expect(describePart(part("Vqw3ms"))).toBe(
      "verbo · Qal · imperfeito sequencial · 3ª pessoa · masculino · singular",
    );
  });

  it("describes an infinitive, which has no person", () => {
    expect(describePart(part("Vhc"))).toBe("verbo · Hiphil · infinitivo construto");
  });

  it("describes a participle with its gender, number and state", () => {
    expect(describePart(part("Vqrmsa"))).toBe(
      "verbo · Qal · particípio ativo · masculino · singular · absoluto",
    );
  });

  it("names the small words: conjunction, preposition, article and object marker", () => {
    expect(describePart(part("C"))).toBe("conjunção");
    expect(describePart(part("R"))).toBe("preposição");
    expect(describePart(part("Td"))).toBe("partícula · artigo definido");
    expect(describePart(part("To"))).toBe("partícula · marcador de objeto direto");
  });

  it("tells when a preposition carries a hidden article", () => {
    expect(describePart(part("Rd"))).toBe("preposição · com o artigo escondido");
  });

  it("describes a pronominal suffix", () => {
    expect(describePart(part("Sp1cp"))).toBe("sufixo · pronominal · 1ª pessoa · comum · plural");
  });

  it("falls back to the raw code instead of inventing a meaning", () => {
    expect(describePart(part("Zzz"))).toBe("Zzz");
  });
});

describe("nounAgreement", () => {
  it.each([
    ["Ncmsa", "masculino", "singular"],
    ["Ncfsa", "feminino", "singular"],
    ["Ncmpa", "masculino", "plural"],
    ["Ncfpc", "feminino", "plural"],
  ])("reads %s as %s %s", (morph, gender, number) => {
    expect(nounAgreement(part(morph))).toEqual({ gender, number });
  });

  it("is undefined when the code does not say the gender (both or common)", () => {
    expect(nounAgreement(part("Ncbpa"))).toBeUndefined();
  });

  it("is undefined for words that are not nouns", () => {
    expect(nounAgreement(part("Vqw3ms"))).toBeUndefined();
    expect(nounAgreement(part("C"))).toBeUndefined();
  });
});

describe("nounState", () => {
  it.each([
    ["Ncmsa", "absoluto"],
    ["Ncmpc", "construto"],
    ["Ncmsd", "determinado"],
  ])("reads %s as %s", (morph, state) => {
    expect(nounState(part(morph))).toBe(state);
  });

  it("is undefined for a word that is not a noun", () => {
    expect(nounState(part("Vqw3ms"))).toBeUndefined();
  });
});

describe("verbForm", () => {
  it("reads the stem and the form of a verb (Gênesis 1:14, וַיֹּאמֶר)", () => {
    expect(verbForm(part("Vqw3ms"))).toEqual({ stem: "Qal", form: "imperfeito sequencial" });
  });

  it("reads a Hiphil infinitive", () => {
    expect(verbForm(part("Vhc"))).toEqual({ stem: "Hiphil", form: "infinitivo construto" });
  });

  it("is undefined for a word that is not a verb", () => {
    expect(verbForm(part("Ncmsa"))).toBeUndefined();
  });
});
