import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import type { Card } from "../model/Card";
import { hasHebrewFront } from "../model/hasHebrewFront";

interface FlashcardCardProps {
  card: Card;
  isFlipped: boolean;
  onFlip: () => void;
}

function focusWithoutScrolling(element: HTMLButtonElement | null) {
  element?.focus({ preventScroll: true });
}

function Front({ card }: { card: Card }) {
  if (hasHebrewFront(card)) {
    return <Hebrew className="text-center text-6xl">{card.front}</Hebrew>;
  }
  return (
    <span className="block text-center text-xl">
      <MixedText>{card.front}</MixedText>
    </span>
  );
}

/** The card is a native button, so click, Space and Enter all flip it. */
export function FlashcardCard({ card, isFlipped, onFlip }: FlashcardCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 text-card-foreground">
      <button
        key={card.id}
        ref={focusWithoutScrolling}
        type="button"
        onClick={onFlip}
        aria-expanded={isFlipped}
        className="block w-full rounded-lg p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Front card={card} />
        <span className="sr-only"> Pressione Espaço ou Enter para virar o cartão.</span>
      </button>
      <div aria-live="polite" className="min-h-16 border-t border-border pt-4 text-center text-lg">
        {isFlipped && <MixedText>{card.back}</MixedText>}
      </div>
    </div>
  );
}
