import { describe, expect, it } from "vitest";
import { roleOf } from "@/features/hebrew/model/morphology";
import { CONSTRUCT_CHAINS, ROOT_FAMILIES, STATE_NOUNS, VERB_EXAMPLES, VERBAL_CLAUSES } from "./analysis";

describe("Level 3 analysis of the passages", () => {
  it("finds nouns in the absolute and in the construct state", () => {
    expect(STATE_NOUNS.length).toBeGreaterThanOrEqual(8);
  });

  it("finds construct chains: a noun followed by the noun it depends on", () => {
    expect(CONSTRUCT_CHAINS.length).toBeGreaterThanOrEqual(5);
    expect(CONSTRUCT_CHAINS.every((chain) => chain.first.meaning && chain.second.meaning)).toBe(true);
  });

  it("finds verbs with their stem and form", () => {
    expect(VERB_EXAMPLES.length).toBeGreaterThanOrEqual(8);
    expect(VERB_EXAMPLES.some((example) => example.verb.stem === "Qal")).toBe(true);
    expect(VERB_EXAMPLES.some((example) => example.verb.form === "imperfeito sequencial")).toBe(true);
  });

  it("builds root families of three letters with at least two forms", () => {
    expect(ROOT_FAMILIES.length).toBeGreaterThanOrEqual(3);
    expect(ROOT_FAMILIES.every((family) => family.root.length === 3 && family.forms.length >= 2)).toBe(true);
    expect(ROOT_FAMILIES.every((family) => new Set(family.forms.map((form) => form.text)).size === family.forms.length)).toBe(true);
  });

  it("finds verbal clauses: a conjugated verb followed by its subject", () => {
    expect(VERBAL_CLAUSES.length).toBeGreaterThanOrEqual(8);
    expect(VERBAL_CLAUSES.every((clause) => roleOf(clause.subject.parts.at(-1)!) === "substantivo")).toBe(true);
  });

  it("does not treat two parallel phrases with a pronominal suffix as a construct chain", () => {
    const texts = CONSTRUCT_CHAINS.map((chain) => `${chain.first.text} ${chain.second.text}`);

    expect(CONSTRUCT_CHAINS.every((chain) => chain.first.parts.every((part) => roleOf(part) !== "sufixo"))).toBe(true);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it("only calls a noun the subject after God, or after 'there was / let there be'", () => {
    const lemmas = VERBAL_CLAUSES.map((clause) => clause.subject.parts[0].lemma);
    const verbLemmas = VERBAL_CLAUSES.map((clause) => clause.verb.parts.at(-1)?.lemma);

    expect(lemmas.filter((lemma) => lemma === "430").length).toBeGreaterThanOrEqual(5);
    expect(VERBAL_CLAUSES.every((clause, index) => lemmas[index] === "430" || verbLemmas[index] === "1961")).toBe(true);
  });

  it("leaves out nouns that are an object or a predicate (called night, let us make man)", () => {
    const subjects = VERBAL_CLAUSES.map((clause) => clause.subject.translit);

    expect(subjects).not.toContain("laila");
    expect(subjects).not.toContain("adam");
    expect(subjects).not.toContain("tohu");
  });
});
