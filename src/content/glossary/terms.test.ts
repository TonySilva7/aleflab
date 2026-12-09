import { describe, expect, it } from "vitest";
import { CURRICULUM } from "../curriculum";
import { GLOSSARY_TERMS } from "./terms";

describe("GLOSSARY_TERMS", () => {
  it("has unique ids and terms", () => {
    expect(new Set(GLOSSARY_TERMS.map((term) => term.id)).size).toBe(GLOSSARY_TERMS.length);
    expect(new Set(GLOSSARY_TERMS.map((term) => term.term)).size).toBe(GLOSSARY_TERMS.length);
  });

  it("links every term to an existing module", () => {
    const moduleIds = new Set(CURRICULUM.modules.map((module) => module.id));

    expect(GLOSSARY_TERMS.every((term) => moduleIds.has(term.moduleId))).toBe(true);
  });

  it("covers the terms of the glossary in the spec (6.8)", () => {
    const names = GLOSSARY_TERMS.map((term) => term.term.toLowerCase()).join("|");

    for (const wanted of ["sílaba aberta", "sílaba fechada", "shevá mudo", "shevá vocal", "hatef", "dagesh forte", "patach furtivo", "mapik", "mater lectionis", "maqef", "artigo", "gutural", "marcador de objeto direto"]) {
      expect(names).toContain(wanted);
    }
  });

  it("explains every term with a full sentence and never points to a class", () => {
    expect(GLOSSARY_TERMS.every((term) => term.definition.trim().length > 20)).toBe(true);
    expect(JSON.stringify(GLOSSARY_TERMS).toLowerCase()).not.toMatch(/da aula|como vimos/);
  });
});
