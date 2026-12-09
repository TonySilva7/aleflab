/** How the learner judged an answer; the order matches the keyboard shortcuts 1 to 4. */
export type ReviewRating = "again" | "hard" | "good" | "easy";

export const REVIEW_RATINGS: readonly ReviewRating[] = ["again", "hard", "good", "easy"];
