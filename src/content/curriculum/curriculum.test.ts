import { describe, expect, it } from "vitest";
import { isModuleAvailable } from "@/features/curriculum/model/curriculumQueries";
import { DECKS } from "../decks";
import { FLOWCHARTS } from "../flowcharts";
import { LESSONS } from "../lessons";
import { QUIZZES } from "../quiz";
import { CURRICULUM } from ".";

const { levels, modules, sources } = CURRICULUM;
const HEBREW = /[֐-׿]/;
const ids = (items: readonly { id: string }[]) => items.map((item) => item.id);
const unique = (values: readonly string[]) => new Set(values).size === values.length;

describe("CURRICULUM", () => {
  it("has the four levels in order", () => {
    expect(ids(levels)).toEqual(["nivel-1", "nivel-2", "nivel-3", "nivel-4"]);
    expect(levels.map((level) => level.order)).toEqual([1, 2, 3, 4]);
  });

  it("has unique ids for levels, modules and sources", () => {
    expect(unique(ids(levels))).toBe(true);
    expect(unique(ids(modules))).toBe(true);
    expect(unique(ids(sources))).toBe(true);
  });

  it("puts every module in an existing level, and every level has modules", () => {
    const levelIds = new Set(ids(levels));

    expect(modules.every((module) => levelIds.has(module.levelId))).toBe(true);
    expect(levels.every((level) => modules.some((module) => module.levelId === level.id))).toBe(true);
  });

  it("lists the modules of each level together, in level order", () => {
    const order = modules.map((module) => levels.findIndex((level) => level.id === module.levelId));

    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it("cites only registered sources", () => {
    const registered = new Set(ids(sources));

    expect(modules.every((module) => module.sourceIds.every((id) => registered.has(id)))).toBe(true);
  });

  it("references only decks and quizzes that exist", () => {
    const deckIds = new Set(ids(DECKS));
    const quizIds = new Set(ids(QUIZZES));

    expect(modules.every((module) => module.deckIds.every((id) => deckIds.has(id)))).toBe(true);
    expect(modules.every((module) => module.quizIds.every((id) => quizIds.has(id)))).toBe(true);
  });

  it("gives every deck, quiz, lesson and flowchart to exactly one module", () => {
    const owned = (key: "deckIds" | "quizIds" | "lessonIds" | "flowchartIds") => modules.flatMap((module) => module[key]).sort();

    expect(owned("deckIds")).toEqual(ids(DECKS).sort());
    expect(owned("quizIds")).toEqual(ids(QUIZZES).sort());
    expect(owned("lessonIds")).toEqual(ids(LESSONS).sort());
    expect(owned("flowchartIds")).toEqual(ids(FLOWCHARTS).sort());
  });

  it("keeps question ids unique across quizzes, because mistake cards depend on them", () => {
    const questionIds = QUIZZES.flatMap((quiz) => quiz.questions.map((question) => question.id));

    expect(unique(questionIds)).toBe(true);
  });

  it("writes titles, goals and summaries in plain text with no Hebrew", () => {
    const texts = [
      ...levels.flatMap((level) => [level.title, level.goal]),
      ...modules.flatMap((module) => [module.title, module.summary]),
    ];

    expect(texts.every((text) => text.trim() !== "" && !HEBREW.test(text))).toBe(true);
  });

  it("has the modules of levels 1, 2 and 3 available, all still drafts", () => {
    const available = modules.filter(isModuleAvailable);

    expect(available.map((module) => module.id)).toEqual([
      "alfabeto", "tipos-de-consoantes", "vogais", "marcadores", "silabas-e-guturais",
      "vocabulario", "artigo", "objeto-direto", "preposicoes", "conjuncoes", "genero-e-numero", "substantivos", "verbos", "raizes", "sintaxe",
    ]);
    expect(available.every((module) => module.status === "rascunho")).toBe(true);
  });

  it("cites the sources of every new module and none for the module written from the spec", () => {
    const sourceIdsOf = (id: string) => modules.find((module) => module.id === id)?.sourceIds;

    expect(sourceIdsOf("alfabeto")).toEqual(["S-004", "S-005"]);
    expect(sourceIdsOf("silabas-e-guturais")).toEqual([]);
  });
});
