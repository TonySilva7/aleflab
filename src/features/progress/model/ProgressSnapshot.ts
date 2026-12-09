import type { CardProgress } from "./CardProgress";

export const PROGRESS_SNAPSHOT_VERSION = 1;

/** Everything the learner has achieved so far; this is what gets persisted. */
export interface ProgressSnapshot {
  readonly version: typeof PROGRESS_SNAPSHOT_VERSION;
  /** Progress per flashcard, keyed by card id. */
  readonly cards: Readonly<Record<string, CardProgress>>;
}

export const EMPTY_PROGRESS: ProgressSnapshot = {
  version: PROGRESS_SNAPSHOT_VERSION,
  cards: {},
};
