/** Leitner box number; a higher box means a longer interval between reviews. */
export type BoxNumber = 1 | 2 | 3 | 4 | 5;

export const BOX_NUMBERS: readonly BoxNumber[] = [1, 2, 3, 4, 5];

/** Spaced-repetition state of one flashcard. */
export interface CardProgress {
  readonly cardId: string;
  readonly box: BoxNumber;
  /** When the card is next due for review, as an ISO 8601 date-time string. */
  readonly dueAt: string;
  readonly right: number;
  readonly wrong: number;
}
