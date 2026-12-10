import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import type { Card } from "../model/Card";
import { hasHebrewFront } from "../model/hasHebrewFront";
import { CARD_ACCENT, CARD_LABEL } from "./accents";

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
    <span className="block text-center text-2xl leading-snug font-medium">
      <MixedText>{card.back}</MixedText>
    </span>
  );
}

const FACE =
  "relative flex h-full flex-col items-center justify-center gap-4 rounded-[2rem] border p-8 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_18px_40px_-18px_rgb(0_0_0/0.22)] [backface-visibility:hidden] [grid-area:1/1]";

/**
 * The card is one native button, so click, Space and Enter all flip it. It looks like a real card:
 * portrait, soft corners and a light shadow, with a small label for its kind. Both faces are
 * always on the page and the card turns around to show the other one (a still swap when the
 * person asks the system for less motion). The face that is turned away is hidden from screen
 * readers, and a hidden live region says out loud what the back shows.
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
        className="card-pop block w-full cursor-pointer rounded-[2rem] text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span
          className={`grid aspect-[5/6] max-h-[42svh] w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-safe:hover:-translate-y-1 motion-reduce:transition-none ${
            isFlipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          <span aria-hidden={isFlipped} className={`${FACE} border-border bg-card`}>
            <span
              className={`absolute start-6 top-6 rounded-full px-3 py-1 text-xs font-medium text-tone-ink ${accent.tint}`}
            >
              {CARD_LABEL[card.kind]}
            </span>
            <Front card={card} />
            <span
              className="absolute bottom-6 text-xs tracking-wide text-muted-foreground"
              aria-hidden="true"
            >
              Toque para virar ↻
            </span>
          </span>
          <span
            aria-hidden={!isFlipped}
            className={`${FACE} [transform:rotateY(180deg)] border-transparent ${accent.solid}`}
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
