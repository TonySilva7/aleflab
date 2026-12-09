import {
  findCardProgress,
  recordCardProgress,
  type ProgressSnapshot,
} from "@/features/progress/model/ProgressSnapshot";
import type { ReviewRating } from "./ReviewRating";
import type { ReviewScheduler } from "./ReviewScheduler";

interface ReviewRequest {
  readonly snapshot: ProgressSnapshot;
  readonly cardId: string;
  readonly rating: ReviewRating;
  readonly now: Date;
  readonly scheduler: ReviewScheduler;
}

/** Snapshot after the learner rated one card. */
export function reviewCard({
  snapshot,
  cardId,
  rating,
  now,
  scheduler,
}: ReviewRequest): ProgressSnapshot {
  const current = findCardProgress(snapshot, cardId) ?? scheduler.startingProgress(cardId, now);
  return recordCardProgress(snapshot, scheduler.schedule(current, rating, now));
}
