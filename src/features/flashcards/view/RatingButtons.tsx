import { REVIEW_RATINGS, type ReviewRating } from "../model/ReviewRating";
import { RATING_LABELS, shortcutKeyFor } from "./ratingLabels";

interface RatingButtonsProps {
  isEnabled: boolean;
  onRate: (rating: ReviewRating) => void;
}

const RATING_COLORS: Readonly<Record<ReviewRating, string>> = {
  again: "bg-tone-clay/70 border-tone-clay-edge",
  hard: "bg-tone-peach/70 border-tone-peach-edge",
  good: "bg-tone-sage/70 border-tone-sage-edge",
  easy: "bg-tone-straw/70 border-tone-straw-edge",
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
          className={`rounded-2xl border px-4 py-3 font-semibold text-tone-ink transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring enabled:cursor-pointer enabled:hover:brightness-95 enabled:active:scale-[0.98] disabled:opacity-40 disabled:grayscale ${RATING_COLORS[rating]}`}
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
