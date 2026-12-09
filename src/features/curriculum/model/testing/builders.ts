import type { Curriculum, Level, Module, Source } from "../Curriculum";

export function aLevel(overrides: Partial<Level> = {}): Level {
  return { id: "nivel-1", order: 1, title: "Level", goal: "A goal", ...overrides };
}

export function aModule(overrides: Partial<Module> = {}): Module {
  return {
    id: "module-1",
    levelId: "nivel-1",
    title: "Module",
    summary: "A summary",
    status: "rascunho",
    sourceIds: [],
    deckIds: [],
    quizIds: [],
    lessonIds: [],
    flowchartIds: [],
    passageIds: [],
    ...overrides,
  };
}

export function aSource(overrides: Partial<Source> = {}): Source {
  return { id: "S-1", citation: "A source", license: "CC BY 4.0", ...overrides };
}

export function aCurriculum(overrides: Partial<Curriculum> = {}): Curriculum {
  return { levels: [aLevel()], modules: [aModule()], sources: [], ...overrides };
}
