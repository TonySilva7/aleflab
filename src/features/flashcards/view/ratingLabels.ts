import { REVIEW_RATINGS, type ReviewRating } from "../model/ReviewRating";

export const RATING_LABELS: Readonly<Record<ReviewRating, string>> = {
  again: "Errei",
  hard: "Difícil",
  good: "Acertei",
  easy: "Fácil",
};

/** The keys "1" to "4" rate the card in the order of REVIEW_RATINGS. */
export function ratingForKey(key: string): ReviewRating | undefined {
  return REVIEW_RATINGS.find((_rating, index) => key === String(index + 1));
}

export function shortcutKeyFor(rating: ReviewRating): string {
  return String(REVIEW_RATINGS.indexOf(rating) + 1);
}
