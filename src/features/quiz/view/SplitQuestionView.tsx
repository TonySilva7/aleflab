import { Fragment, useState } from "react";
import { Hebrew } from "@/shared/components/Hebrew";
import { splitLetters } from "@/features/hebrew/model/splitLetters";
import { Button } from "@/shared/ui/button";
import type { Answer } from "../model/Answer";
import type { SplitQuestion } from "../model/Question";

interface SplitQuestionViewProps {
  question: SplitQuestion;
  given: Answer | undefined;
  onSubmit: (answer: Answer) => void;
}

interface CutButtonProps {
  position: number;
  isCut: boolean;
  isLocked: boolean;
  onToggle: () => void;
}

/** A break between two letters. "|" means cut, "·" means no cut, so state is never only a color. */
function CutButton({ position, isCut, isLocked, onToggle }: CutButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isCut}
      aria-label={`Cortar depois da letra ${position}`}
      disabled={isLocked}
      onClick={onToggle}
      className="mx-1 h-12 min-w-8 rounded-xl border border-dashed border-border font-sans text-2xl font-bold hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-solid aria-pressed:border-primary"
    >
      {isCut ? "|" : "·"}
    </button>
  );
}

export function SplitQuestionView({ question, given, onSubmit }: SplitQuestionViewProps) {
  const [cuts, setCuts] = useState<readonly number[]>([]);
  const letters = splitLetters(question.word.hebrew);
  const shownCuts = given?.type === "split" ? given.cuts : cuts;
  const isAnswered = given !== undefined;

  const toggle = (position: number) => {
    setCuts(cuts.includes(position) ? cuts.filter((cut) => cut !== position) : [...cuts, position]);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Clique entre as letras para marcar o fim de cada sílaba. O sinal | indica um corte.
      </p>
      <div
        dir="rtl"
        className="flex flex-wrap items-center justify-center font-hebrew text-6xl leading-relaxed"
      >
        {letters.map((letter, index) => (
          <Fragment key={index}>
            <span lang="he">{letter}</span>
            {index < letters.length - 1 && (
              <CutButton
                position={index + 1}
                isCut={shownCuts.includes(index + 1)}
                isLocked={isAnswered}
                onToggle={() => toggle(index + 1)}
              />
            )}
          </Fragment>
        ))}
      </div>
      {isAnswered ? (
        <ul className="space-y-1 text-center">
          {question.word.syllables.map((syllable) => (
            <li key={syllable.text}>
              <Hebrew inline>{syllable.text}</Hebrew> · {syllable.translit} ({syllable.kind})
            </li>
          ))}
        </ul>
      ) : (
        <Button size="lg" onClick={() => onSubmit({ type: "split", cuts })}>
          Conferir
        </Button>
      )}
    </div>
  );
}
