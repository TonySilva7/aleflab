import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import type { Card } from "../model/Card";
import { hasHebrewFront } from "../model/hasHebrewFront";
import { CARD_ACCENT } from "./accents";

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
    <span className="block text-center text-2xl font-medium">
      <MixedText>{card.back}</MixedText>
    </span>
  );
}

const FACE =
  "flex h-full flex-col items-center justify-center gap-4 rounded-3xl border-2 border-b-8 p-6 [backface-visibility:hidden] [grid-area:1/1]";

/**
 * The card is one native button, so click, Space and Enter all flip it. It looks like a real card:
 * portrait, with rounded corners and a thick colored edge at the bottom. Both faces are always on
 * the page and the card turns around to show the other one (a still swap when the person asks
 * the system for less motion). The face that is turned away is hidden from screen readers, and a
 * hidden live region says out loud what the back shows.
 */
export function FlashcardCard({ card, isFlipped, onFlip }: FlashcardCardProps) {
  const accent = CARD_ACCENT[card.kind];
  return (
    <div className="mx-auto w-full max-w-sm [perspective:1200px]">
      <button
        key={card.id}
        ref={focusWithoutScrolling}
        type="button"
        onClick={onFlip}
        aria-expanded={isFlipped}
        className="card-pop block w-full cursor-pointer rounded-3xl text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span
          className={`grid aspect-[5/6] max-h-[42svh] w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-safe:hover:-translate-y-1 motion-reduce:transition-none ${
            isFlipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          <span
            aria-hidden={isFlipped}
            className={`${FACE} border-border bg-card shadow-md ${accent.frontEdge}`}
          >
            <Front card={card} />
            <span className="text-sm font-medium text-muted-foreground" aria-hidden="true">
              Toque para virar ↻
            </span>
          </span>
          <span
            aria-hidden={!isFlipped}
            className={`${FACE} [transform:rotateY(180deg)] shadow-md ${accent.solid}`}
          >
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
