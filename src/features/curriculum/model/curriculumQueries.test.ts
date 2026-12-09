import { describe, expect, it } from "vitest";
import {
  findModule,
  findModuleOfDeck,
  findModuleOfPassage,
  findModuleOfQuiz,
  isDraft,
  isModuleAvailable,
  modulesOfLevel,
  sourcesOf,
} from "./curriculumQueries";
import { aCurriculum, aModule, aSource } from "./testing/builders";

const first = aModule({
  id: "first",
  levelId: "nivel-1",
  deckIds: ["deck-a"],
  quizIds: ["quiz-a"],
  sourceIds: ["S-1"],
});
const second = aModule({ id: "second", levelId: "nivel-2" });
const third = aModule({ id: "third", levelId: "nivel-1" });
const curriculum = aCurriculum({
  modules: [first, second, third],
  sources: [aSource({ id: "S-1" }), aSource({ id: "S-2" })],
});

describe("curriculum queries", () => {
  it("lists the modules of a level in the order of the trail", () => {
    expect(modulesOfLevel(curriculum, "nivel-1").map((module) => module.id)).toEqual([
      "first",
      "third",
    ]);
    expect(modulesOfLevel(curriculum, "nivel-3")).toEqual([]);
  });

  it("finds a module by id", () => {
    expect(findModule(curriculum, "second")).toBe(second);
    expect(findModule(curriculum, "missing")).toBeUndefined();
  });

  it("finds the module that owns a deck or a quiz", () => {
    expect(findModuleOfDeck(curriculum, "deck-a")).toBe(first);
    expect(findModuleOfQuiz(curriculum, "quiz-a")).toBe(first);
    expect(findModuleOfDeck(curriculum, "deck-z")).toBeUndefined();
    expect(findModuleOfQuiz(curriculum, "quiz-z")).toBeUndefined();
  });

  describe("isModuleAvailable", () => {
    it("is available with a deck, a quiz, a lesson or a flowchart", () => {
      expect(isModuleAvailable(aModule({ deckIds: ["d"] }))).toBe(true);
      expect(isModuleAvailable(aModule({ quizIds: ["q"] }))).toBe(true);
      expect(isModuleAvailable(aModule({ lessonIds: ["l"] }))).toBe(true);
      expect(isModuleAvailable(aModule({ flowchartIds: ["f"] }))).toBe(true);
      expect(isModuleAvailable(aModule({ passageIds: ["p"] }))).toBe(true);
    });

    it("is only announced when it has nothing", () => {
      expect(isModuleAvailable(aModule())).toBe(false);
    });
  });

  it("finds the module that owns a passage", () => {
    const reading = aModule({ id: "reading", passageIds: ["p1"] });

    expect(findModuleOfPassage(aCurriculum({ modules: [reading] }), "p1")).toBe(reading);
    expect(findModuleOfPassage(curriculum, "p1")).toBeUndefined();
  });

  it("flags unreviewed content as a draft", () => {
    expect(isDraft(aModule({ status: "rascunho" }))).toBe(true);
    expect(isDraft(aModule({ status: "revisado" }))).toBe(false);
  });

  it("returns only the sources a module cites", () => {
    expect(sourcesOf(curriculum, first).map((source) => source.id)).toEqual(["S-1"]);
    expect(sourcesOf(curriculum, second)).toEqual([]);
  });
});
