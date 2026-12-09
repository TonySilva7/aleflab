import { BOX_NUMBERS, type BoxNumber } from "@/features/progress/model/CardProgress";
import type { ReviewRating } from "./ReviewRating";
import type { ReviewScheduler } from "./ReviewScheduler";
import { startOfDayAfter } from "./startOfDayAfter";

/** Days until the next review for boxes 1 to 5 (decision D-002). */
export const LEITNER_INTERVALS_IN_DAYS: readonly number[] = [1, 2, 4, 8, 16];

const FIRST_BOX_INDEX = 0;
const LAST_BOX_INDEX = BOX_NUMBERS.length - 1;

/** How many boxes a card climbs; "again" is handled apart because it resets the card. */
const BOXES_TO_CLIMB = { hard: 0, good: 1, easy: 2 } as const;

function nextBoxIndex(currentBox: BoxNumber, rating: ReviewRating): number {
  if (rating === "again") return FIRST_BOX_INDEX;
  return Math.min(currentBox - 1 + BOXES_TO_CLIMB[rating], LAST_BOX_INDEX);
}

export const leitnerScheduler: ReviewScheduler = {
  startingProgress(cardId, now) {
    return {
      cardId,
      box: BOX_NUMBERS[FIRST_BOX_INDEX],
      dueAt: now.toISOString(),
      right: 0,
      wrong: 0,
    };
  },

  schedule(current, rating, now) {
    const boxIndex = nextBoxIndex(current.box, rating);
    const wasWrong = rating === "again";
    return {
      cardId: current.cardId,
      box: BOX_NUMBERS[boxIndex],
      dueAt: startOfDayAfter(now, LEITNER_INTERVALS_IN_DAYS[boxIndex]).toISOString(),
      right: current.right + (wasWrong ? 0 : 1),
      wrong: current.wrong + (wasWrong ? 1 : 0),
    };
  },
};
