import type { CardProgress } from "@/features/progress/model/CardProgress";
import {
  findCardProgress,
  type ProgressSnapshot,
} from "@/features/progress/model/ProgressSnapshot";
import type { Card, Deck } from "./Card";

/** "due": what is scheduled for today; "all": the whole deck, even before its due date. */
export type StudyMode = "due" | "all";

export interface StudyQueueOptions {
  readonly now: Date;
  readonly mode: StudyMode;
}

export function isDue(progress: CardProgress, now: Date): boolean {
  return Date.parse(progress.dueAt) <= now.getTime();
}

/**
 * Cards to study in one session. In "due" mode, overdue reviews come first (oldest
 * first) and cards never studied follow in deck order.
 */
export function buildStudyQueue(
  deck: Deck,
  snapshot: ProgressSnapshot,
  { now, mode }: StudyQueueOptions,
): readonly Card[] {
  if (mode === "all") return deck.cards;

  const overdue: { card: Card; dueAt: number }[] = [];
  const neverStudied: Card[] = [];
  for (const card of deck.cards) {
    const progress = findCardProgress(snapshot, card.id);
    if (!progress) neverStudied.push(card);
    else if (isDue(progress, now)) overdue.push({ card, dueAt: Date.parse(progress.dueAt) });
  }
  overdue.sort((first, second) => first.dueAt - second.dueAt);
  return [...overdue.map(({ card }) => card), ...neverStudied];
}
