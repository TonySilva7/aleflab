import { useState } from "react";
import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import type { Card } from "../model/Card";
import { hasHebrewFront } from "../model/hasHebrewFront";
import { BACK_LABEL, CARD_ACCENT, CARD_LABEL } from "./accents";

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
  "relative flex h-full flex-col items-center justify-center gap-4 rounded-[2rem] border border-border p-8 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_18px_40px_-18px_rgb(0_0_0/0.22)] [backface-visibility:hidden] [grid-area:1/1]";

const LABEL = "absolute start-6 top-6 rounded-full px-3 py-1 text-xs font-medium text-tone-ink";
const HINT = "absolute bottom-6 text-xs tracking-wide text-muted-foreground";

/** A light that sweeps over the card while it turns, so the turn catches the eye. */
function Sheen({ isFlipped }: { isFlipped: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 dark:via-white/10 ${
        isFlipped ? "card-sheen-a" : "card-sheen-b"
      }`}
    />
  );
}

/**
 * A card that turns around like a real one: it lifts toward the viewer, turns on its vertical
 * axis, and settles back, with a shadow on the "table" that shrinks while it is in the air and a
 * light that sweeps over it. Nothing moves until the first turn, and with reduced motion the
 * card swaps faces at once.
 */
function Turnable({ card, isFlipped, onFlip }: FlashcardCardProps) {
  const [hasTurned, setHasTurned] = useState(false);
  const accent = CARD_ACCENT[card.kind];
  const isAnimated = isFlipped || hasTurned;
  const direction = isFlipped ? "a" : "b";
  return (
    <div className="mx-auto w-full max-w-sm [perspective:900px]">
      <button
        type="button"
        ref={focusWithoutScrolling}
        onClick={() => {
          setHasTurned(true);
          onFlip();
        }}
        aria-expanded={isFlipped}
        className="card-pop relative block w-full cursor-pointer rounded-[2rem] text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-x-8 -bottom-4 h-8 rounded-full bg-black/25 blur-xl ${isAnimated ? `card-ground-${direction}` : ""}`}
        />
        <span
          className={`relative grid aspect-[5/6] max-h-[42svh] w-full [transform-style:preserve-3d] ${
            isFlipped ? "[transform:rotateY(180deg)]" : ""
          } ${isAnimated ? (isFlipped ? "card-flip-forward" : "card-flip-back") : ""}`}
        >
          <span aria-hidden={isFlipped} className={`${FACE} bg-card`}>
            <span className={`${LABEL} ${accent.tint}`}>{CARD_LABEL[card.kind]}</span>
            <Front card={card} />
            <span className={HINT} aria-hidden="true">
              Toque para virar ↻
            </span>
            <Sheen isFlipped={isFlipped} />
          </span>
          <span
            aria-hidden={!isFlipped}
            className={`${FACE} bg-gradient-to-b ${accent.wash} [transform:rotateY(180deg)]`}
          >
            <span className={`${LABEL} ${accent.tint}`}>{BACK_LABEL}</span>
            <Back card={card} />
            <span className={HINT} aria-hidden="true">
              Toque para voltar ↻
            </span>
            <Sheen isFlipped={isFlipped} />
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

/** The card is one native button, so click, Space and Enter all flip it. */
export function FlashcardCard(props: FlashcardCardProps) {
  // A new card starts again from its front, without any animation.
  return <Turnable key={props.card.id} {...props} />;
}
