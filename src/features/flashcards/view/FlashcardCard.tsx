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

function Back({ card }: { card: Card }) {
  return (
    <span className="block text-center text-xl">
      <MixedText>{card.back}</MixedText>
    </span>
  );
}

const FACE =
  "flex min-h-52 flex-col items-center justify-center gap-3 rounded-2xl border border-border p-6 [backface-visibility:hidden] [grid-area:1/1]";

/**
 * The card is one native button, so click, Space and Enter all flip it. Both faces are always on
 * the page and the card turns around to show the other one (a still swap when the person asks
 * the system for less motion). The face that is turned away is hidden from screen readers, and a
 * hidden live region says out loud what the back shows.
 */
export function FlashcardCard({ card, isFlipped, onFlip }: FlashcardCardProps) {
  return (
    <div className="[perspective:1200px]">
      <button
        key={card.id}
        ref={focusWithoutScrolling}
        type="button"
        onClick={onFlip}
        aria-expanded={isFlipped}
        className="card-pop block w-full cursor-pointer rounded-2xl text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span
          className={`grid transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-safe:hover:-translate-y-1 motion-reduce:transition-none ${
            isFlipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          <span aria-hidden={isFlipped} className={`${FACE} bg-card shadow-sm`}>
            <Front card={card} />
            <span className="text-xs text-muted-foreground" aria-hidden="true">
              Toque para virar ↻
            </span>
          </span>
          <span aria-hidden={!isFlipped} className={`${FACE} [transform:rotateY(180deg)] bg-muted`}>
            <Back card={card} />
          </span>
        </span>
        <span className="sr-only"> Pressione Espaço ou Enter para virar o cartão.</span>
      </button>
      <div role="status" className="sr-only">
        {isFlipped && `Verso: ${card.back}`}
      </div>
    </div>
  );
}
