import { MixedText } from "@/shared/components/MixedText";
import { Button } from "@/shared/ui/button";
import { focusOnMount } from "./focusOnMount";

interface FeedbackPanelProps {
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
  isLastQuestion: boolean;
  onNext: () => void;
}

export function FeedbackPanel({
  isCorrect,
  correctAnswer,
  explanation,
  isLastQuestion,
  onNext,
}: FeedbackPanelProps) {
  return (
    <section role="status" className="space-y-3 rounded-xl border border-border bg-muted p-5">
      <h3 className="text-lg font-semibold">{isCorrect ? "✓ Correto!" : "✗ Incorreto."}</h3>
      {!isCorrect && (
        <p>
          Resposta certa: <MixedText>{correctAnswer}</MixedText>
        </p>
      )}
      <p>
        <MixedText>{explanation}</MixedText>
      </p>
      <Button ref={focusOnMount} onClick={onNext}>
        {isLastQuestion ? "Ver resultado" : "Próxima pergunta"}
      </Button>
    </section>
  );
}
