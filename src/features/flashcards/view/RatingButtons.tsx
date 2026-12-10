import { Button } from "@/shared/ui/button";
import { REVIEW_RATINGS, type ReviewRating } from "../model/ReviewRating";
import { RATING_LABELS, shortcutKeyFor } from "./ratingLabels";

interface RatingButtonsProps {
  isEnabled: boolean;
  onRate: (rating: ReviewRating) => void;
}

/** A small dot of the palette tells the ratings apart; the buttons keep the style of the site. */
const RATING_DOTS: Readonly<Record<ReviewRating, string>> = {
  again: "bg-tone-clay-edge",
  hard: "bg-tone-peach-edge",
  good: "bg-tone-sage-edge",
  easy: "bg-tone-straw-edge",
};

export function RatingButtons({ isEnabled, onRate }: RatingButtonsProps) {
  return (
    <div
      role="group"
      aria-label="Como foi a resposta?"
      className="mx-auto grid max-w-sm grid-cols-2 gap-3"
    >
      {REVIEW_RATINGS.map((rating) => (
        <Button
          key={rating}
          variant="outline"
          size="lg"
          disabled={!isEnabled}
          aria-keyshortcuts={shortcutKeyFor(rating)}
          onClick={() => onRate(rating)}
        >
          <span aria-hidden="true" className={`size-2.5 rounded-full ${RATING_DOTS[rating]}`} />
          {RATING_LABELS[rating]}
          <span aria-hidden="true" className="ms-1 text-xs opacity-60">
            ({shortcutKeyFor(rating)})
          </span>
        </Button>
      ))}
    </div>
  );
}
