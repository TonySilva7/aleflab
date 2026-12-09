import { Hebrew } from "@/shared/components/Hebrew";
import { Button } from "@/shared/ui/button";
import type { Answer } from "../model/Answer";
import type { CountVowelsQuestion } from "../model/Question";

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
          <Button
            key={count}
            size="lg"
            variant={chosen === count ? "default" : "outline"}
            disabled={given !== undefined}
            aria-label={`${count} ${count === 1 ? "vogal" : "vogais"}`}
            onClick={() => onSubmit({ type: "count-vowels", count })}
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
          </Button>
        ))}
      </div>
    </div>
  );
}
