import { Button } from "@/shared/ui/button";
import { REVIEW_RATINGS, type ReviewRating } from "../model/ReviewRating";
import { RATING_LABELS, shortcutKeyFor } from "./ratingLabels";

interface RatingButtonsProps {
  isEnabled: boolean;
  onRate: (rating: ReviewRating) => void;
}

export function RatingButtons({ isEnabled, onRate }: RatingButtonsProps) {
  return (
    <div
      role="group"
      aria-label="Como foi a resposta?"
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {REVIEW_RATINGS.map((rating) => (
        <Button
          key={rating}
          variant={rating === "again" ? "outline" : "default"}
          size="lg"
          disabled={!isEnabled}
          aria-keyshortcuts={shortcutKeyFor(rating)}
          onClick={() => onRate(rating)}
        >
          {RATING_LABELS[rating]}
          <span aria-hidden="true" className="ms-1 text-xs opacity-70">
            ({shortcutKeyFor(rating)})
          </span>
        </Button>
      ))}
    </div>
  );
}
