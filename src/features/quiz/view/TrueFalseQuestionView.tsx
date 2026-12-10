import type { Answer } from "../model/Answer";
import type { TrueFalseQuestion } from "../model/Question";
import { optionClasses } from "./optionClasses";

interface TrueFalseQuestionViewProps {
  question: TrueFalseQuestion;
  headingId: string;
  given: Answer | undefined;
  onSubmit: (answer: Answer) => void;
}

const CHOICES = [
  { value: true, label: "Verdadeiro" },
  { value: false, label: "Falso" },
] as const;

export function TrueFalseQuestionView({
  question,
  headingId,
  given,
  onSubmit,
}: TrueFalseQuestionViewProps) {
  const chosen = given?.type === "tf" ? given.value : undefined;

  return (
    <div role="group" aria-labelledby={headingId} className="grid grid-cols-2 gap-3">
      {CHOICES.map(({ value, label }) => (
        <button
          key={label}
          type="button"
          disabled={given !== undefined}
          onClick={() => onSubmit({ type: "tf", value })}
          className={`rounded-2xl border p-4 text-center font-hand text-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring enabled:cursor-pointer motion-reduce:transition-none ${optionClasses(
            {
              isAnswered: given !== undefined,
              isCorrectAnswer: value === question.answer,
              isChosen: chosen === value,
            },
          )}`}
        >
          {label}
          {given !== undefined && value === question.answer && (
            <span className="ms-2 text-xs">✓ certa</span>
          )}
          {chosen === value && value !== question.answer && (
            <span className="ms-2 text-xs">✗ sua resposta</span>
          )}
        </button>
      ))}
    </div>
  );
}
