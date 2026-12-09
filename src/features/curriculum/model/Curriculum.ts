import type { ContentStatus } from "./ContentStatus";

export type LevelId = "nivel-1" | "nivel-2" | "nivel-3" | "nivel-4";

export interface Level {
  readonly id: LevelId;
  readonly order: number;
  readonly title: string;
  /** What the learner can do after the level, in simple language. */
  readonly goal: string;
}

/** A public source of content, registered in docs/sources.md. */
export interface Source {
  readonly id: string;
  readonly citation: string;
  readonly url?: string;
  readonly license: string;
}

export interface Module {
  readonly id: string;
  readonly levelId: LevelId;
  readonly title: string;
  readonly summary: string;
  readonly status: ContentStatus;
  /** Ids of the sources the module cites; empty for the content that came with the spec (sections 6.1 to 6.8). */
  readonly sourceIds: readonly string[];
  readonly deckIds: readonly string[];
  readonly quizIds: readonly string[];
  readonly lessonIds: readonly string[];
  readonly flowchartIds: readonly string[];
  /** Passages to read, each with its own page. */
  readonly passageIds: readonly string[];
}

/** Levels and modules are listed in the order the trail suggests. */
export interface Curriculum {
  readonly levels: readonly Level[];
  readonly modules: readonly Module[];
  readonly sources: readonly Source[];
}
