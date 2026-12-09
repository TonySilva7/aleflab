import { Button } from "@/shared/ui/button";
import type { Answer } from "../model/Answer";
import type { TrueFalseQuestion } from "../model/Question";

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
        <Button
          key={label}
          size="lg"
          variant={chosen === value ? "default" : "outline"}
          disabled={given !== undefined}
          onClick={() => onSubmit({ type: "tf", value })}
        >
          {label}
          {given !== undefined && value === question.answer && (
            <span className="ms-2 text-xs">✓ certa</span>
          )}
          {chosen === value && value !== question.answer && (
            <span className="ms-2 text-xs">✗ sua resposta</span>
          )}
        </Button>
      ))}
    </div>
  );
}
