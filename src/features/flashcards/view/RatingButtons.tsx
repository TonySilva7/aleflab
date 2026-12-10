import { REVIEW_RATINGS, type ReviewRating } from "../model/ReviewRating";
import { RATING_LABELS, shortcutKeyFor } from "./ratingLabels";

interface RatingButtonsProps {
  isEnabled: boolean;
  onRate: (rating: ReviewRating) => void;
}

const RATING_COLORS: Readonly<Record<ReviewRating, string>> = {
  again: "bg-tone-clay border-tone-clay-edge",
  hard: "bg-tone-peach border-tone-peach-edge",
  good: "bg-tone-sage border-tone-sage-edge",
  easy: "bg-tone-straw border-tone-straw-edge",
};

export function RatingButtons({ isEnabled, onRate }: RatingButtonsProps) {
  return (
    <div
      role="group"
      aria-label="Como foi a resposta?"
      className="mx-auto grid max-w-sm grid-cols-2 gap-3"
    >
      {REVIEW_RATINGS.map((rating) => (
        <button
          key={rating}
          type="button"
          disabled={!isEnabled}
          aria-keyshortcuts={shortcutKeyFor(rating)}
          onClick={() => onRate(rating)}
          className={`rounded-2xl border-2 border-b-4 px-4 py-3 font-bold text-tone-ink transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring enabled:cursor-pointer enabled:active:translate-y-0.5 enabled:active:border-b-2 disabled:opacity-40 disabled:grayscale ${RATING_COLORS[rating]}`}
        >
          {RATING_LABELS[rating]}
          <span aria-hidden="true" className="ms-1 text-xs opacity-80">
            ({shortcutKeyFor(rating)})
          </span>
        </button>
      ))}
    </div>
  );
}
