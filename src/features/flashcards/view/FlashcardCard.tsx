import { useState } from "react";
import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import { PlayButton } from "@/shared/components/PlayButton";
import { WordVisual } from "@/shared/components/WordVisual";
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
    <span className="block text-center font-hand text-xl">
      <MixedText>{card.front}</MixedText>
    </span>
  );
}

function Back({ card }: { card: Card }) {
  return (
    <span className="flex flex-col items-center gap-4 text-center font-hand text-xl leading-relaxed font-normal">
      {card.visual && <WordVisual code={card.visual} size="lg" />}
      {/* One wrapper for the whole text: MixedText returns loose text and Hebrew pieces, and in a
          flex column each piece would take a line of its own. */}
      <span>
        <MixedText>{card.back}</MixedText>
      </span>
    </span>
  );
}

const FACE =
  "relative flex h-full flex-col items-center justify-center gap-4 rounded-[2rem] border border-border p-8 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_10px_24px_-16px_rgb(0_0_0/0.16)] [backface-visibility:hidden] [grid-area:1/1]";

const LABEL = "absolute start-6 top-6 rounded-full px-3 py-1 text-xs font-medium text-tone-ink";
const HINT = "absolute bottom-6 text-xs tracking-wide text-muted-foreground";

/** The face darkens a little while the card passes edge-on, as a real card would in the light. */
function Shade({ isFlipped, isAnimated }: { isFlipped: boolean; isAnimated: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 rounded-[2rem] bg-black/15 opacity-0 dark:bg-black/30 ${
        isAnimated ? (isFlipped ? "card-shade-a" : "card-shade-b") : ""
      }`}
    />
  );
}

/**
 * A card that turns around smoothly on its vertical axis, seen in perspective. While it turns,
 * the face darkens a little and the shadow on the "table" shrinks and softens. Nothing moves
 * until the first turn, and with reduced motion the card swaps faces at once.
 */
function Turnable({ card, isFlipped, onFlip }: FlashcardCardProps) {
  const [hasTurned, setHasTurned] = useState(false);
  const accent = CARD_ACCENT[card.kind];
  const isAnimated = isFlipped || hasTurned;
  const direction = isFlipped ? "a" : "b";
  return (
    <div className="relative mx-auto w-full max-w-sm [perspective:1400px]">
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
          className={`absolute inset-x-8 -bottom-1 h-4 rounded-full bg-black/10 blur-lg ${isAnimated ? `card-ground-${direction}` : ""}`}
        />
        <span
          className={`relative grid aspect-[5/6] max-h-[42svh] w-full transition-transform duration-[650ms] ease-[cubic-bezier(0.4,0.15,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none ${
            isFlipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          <span aria-hidden={isFlipped} className={`${FACE} bg-card`}>
            <span className={`${LABEL} ${accent.tint}`}>{CARD_LABEL[card.kind]}</span>
            <Front card={card} />
            <span className={HINT} aria-hidden="true">
              Toque para virar ↻
            </span>
            <Shade isFlipped={isFlipped} isAnimated={isAnimated} />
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
            <Shade isFlipped={isFlipped} isAnimated={isAnimated} />
          </span>
        </span>
        <span className="sr-only"> Pressione Espaço ou Enter para virar o cartão.</span>
      </button>
      {/* Outside the card button (a button cannot hold a button), over its top corner, and only
          once the answer is shown: hearing the name would give the answer away. */}
      {card.audio && isFlipped && (
        <PlayButton
          src={card.audio}
          label={`Ouvir a pronúncia: ${card.back}`}
          className="card-audio absolute end-5 top-5 z-10"
        />
      )}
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
