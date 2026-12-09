import type { CardProgress } from "../CardProgress";
import { PROGRESS_SNAPSHOT_VERSION, type ProgressSnapshot } from "../ProgressSnapshot";

export function aCardProgress(overrides: Partial<CardProgress> = {}): CardProgress {
  return {
    cardId: "card-1",
    box: 1,
    dueAt: "2026-01-01T00:00:00.000Z",
    right: 0,
    wrong: 0,
    ...overrides,
  };
}

export function aSnapshotOf(...cards: readonly CardProgress[]): ProgressSnapshot {
  return {
    version: PROGRESS_SNAPSHOT_VERSION,
    cards: Object.fromEntries(cards.map((card) => [card.cardId, card])),
  };
}
