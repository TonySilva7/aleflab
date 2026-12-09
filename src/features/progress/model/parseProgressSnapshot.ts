import { BOX_NUMBERS, type BoxNumber, type CardProgress } from "./CardProgress";
import {
  EMPTY_PROGRESS,
  PROGRESS_SNAPSHOT_VERSION,
  type ProgressSnapshot,
} from "./ProgressSnapshot";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBoxNumber(value: unknown): value is BoxNumber {
  return BOX_NUMBERS.some((box) => box === value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isIsoDate(value: unknown): value is string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

function parseCardProgress(key: string, value: unknown): CardProgress | null {
  if (!isRecord(value)) return null;
  const { cardId, box, dueAt, right, wrong } = value;
  if (cardId !== key) return null;
  if (!isBoxNumber(box) || !isIsoDate(dueAt) || !isCount(right) || !isCount(wrong)) return null;
  return { cardId, box, dueAt, right, wrong };
}

/**
 * Validates untrusted data (for example, parsed from storage) at the border.
 * Unknown shapes or versions yield an empty snapshot; invalid cards are dropped
 * so that one bad entry does not erase the rest of the learner's progress.
 */
export function parseProgressSnapshot(raw: unknown): ProgressSnapshot {
  if (!isRecord(raw) || raw.version !== PROGRESS_SNAPSHOT_VERSION || !isRecord(raw.cards)) {
    return EMPTY_PROGRESS;
  }
  const cards: Record<string, CardProgress> = {};
  for (const [key, value] of Object.entries(raw.cards)) {
    const card = parseCardProgress(key, value);
    if (card) cards[key] = card;
  }
  return { version: PROGRESS_SNAPSHOT_VERSION, cards };
}
