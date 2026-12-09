import type { CardProgress } from "@/features/progress/model/CardProgress";
import type { ReviewRating } from "./ReviewRating";

/** Spaced-repetition strategy; replaceable without touching the ViewModel or the View. */
export interface ReviewScheduler {
  /** Progress of a card that has never been reviewed. */
  startingProgress(cardId: string, now: Date): CardProgress;
  /** Progress after reviewing a card; the input is never mutated. */
  schedule(current: CardProgress, rating: ReviewRating, now: Date): CardProgress;
}
