import type { Curriculum, LevelId, Module, Source } from "./Curriculum";

export function modulesOfLevel(curriculum: Curriculum, levelId: LevelId): readonly Module[] {
  return curriculum.modules.filter((module) => module.levelId === levelId);
}

export function findModule(curriculum: Curriculum, moduleId: string): Module | undefined {
  return curriculum.modules.find((module) => module.id === moduleId);
}

export function findModuleOfDeck(curriculum: Curriculum, deckId: string): Module | undefined {
  return curriculum.modules.find((module) => module.deckIds.includes(deckId));
}

export function findModuleOfQuiz(curriculum: Curriculum, quizId: string): Module | undefined {
  return curriculum.modules.find((module) => module.quizIds.includes(quizId));
}

export function findModuleOfPassage(curriculum: Curriculum, passageId: string): Module | undefined {
  return curriculum.modules.find((module) => module.passageIds.includes(passageId));
}

/** A module with nothing to study yet is only announced ("em breve"). */
export function isModuleAvailable(module: Module): boolean {
  const contentCount =
    module.deckIds.length +
    module.quizIds.length +
    module.lessonIds.length +
    module.flowchartIds.length +
    module.passageIds.length;
  return contentCount > 0;
}

/** Whether the learner should be warned that the content was not reviewed yet. */
export function isDraft(module: Module): boolean {
  return module.status === "rascunho";
}

export function sourcesOf(curriculum: Curriculum, module: Module): readonly Source[] {
  return curriculum.sources.filter((source) => module.sourceIds.includes(source.id));
}
