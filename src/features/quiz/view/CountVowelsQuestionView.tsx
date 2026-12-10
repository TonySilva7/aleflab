import { Hebrew } from "@/shared/components/Hebrew";
import type { Answer } from "../model/Answer";
import type { CountVowelsQuestion } from "../model/Question";
import { optionClasses } from "./optionClasses";

interface CountVowelsQuestionViewProps {
  question: CountVowelsQuestion;
  headingId: string;
  given: Answer | undefined;
  onSubmit: (answer: Answer) => void;
}

/** The spec calls a four-syllable word long, so five choices are enough. */
const COUNT_CHOICES = [1, 2, 3, 4, 5] as const;

export function CountVowelsQuestionView({
  question,
  headingId,
  given,
  onSubmit,
}: CountVowelsQuestionViewProps) {
  const chosen = given?.type === "count-vowels" ? given.count : undefined;

  return (
    <div className="space-y-4">
      <Hebrew className="text-center text-6xl">{question.word.hebrew}</Hebrew>
      <div role="group" aria-labelledby={headingId} className="grid grid-cols-5 gap-2">
        {COUNT_CHOICES.map((count) => (
          <button
            key={count}
            type="button"
            disabled={given !== undefined}
            aria-label={`${count} ${count === 1 ? "vogal" : "vogais"}`}
            onClick={() => onSubmit({ type: "count-vowels", count })}
            className={`rounded-2xl border p-3 text-center text-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring enabled:cursor-pointer motion-reduce:transition-none ${optionClasses(
              {
                isAnswered: given !== undefined,
                isCorrectAnswer: count === question.answer,
                isChosen: chosen === count,
              },
            )}`}
          >
            {count}
            {given !== undefined && count === question.answer && (
              <span aria-hidden="true" className="ms-1 text-xs">
                ✓
              </span>
            )}
            {chosen === count && count !== question.answer && (
              <span aria-hidden="true" className="ms-1 text-xs">
                ✗
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
