import Link from "next/link";
import { MixedText } from "@/shared/components/MixedText";
import { Button, buttonVariants } from "@/shared/ui/button";

interface QuizResultsProps {
  score: { correct: number; total: number; percent: number };
  wrongAnswers: readonly { id: string; prompt: string; correctAnswer: string }[];
  mistakesAdded: number;
  hasSaveError: boolean;
  onRestart: () => void;
}

function mistakesMessage(wrongCount: number, added: number): string | null {
  if (wrongCount === 0) return null;
  if (added === 0) return "Esses erros já estavam no baralho Meus erros.";
  return added === 1
    ? "1 pergunta foi adicionada ao baralho Meus erros."
    : `${added} perguntas foram adicionadas ao baralho Meus erros.`;
}

export function QuizResults({
  score,
  wrongAnswers,
  mistakesAdded,
  hasSaveError,
  onRestart,
}: QuizResultsProps) {
  const message = mistakesMessage(wrongAnswers.length, mistakesAdded);
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Resultado</h1>
      <p role="status" className="text-xl">
        Você acertou {score.correct} de {score.total} ({score.percent}%).
      </p>
      {hasSaveError && (
        <p
          role="alert"
          className="rounded-lg border border-destructive p-3 text-sm text-destructive"
        >
          Não foi possível salvar seus erros neste navegador. O armazenamento pode estar desativado.
        </p>
      )}
      {message && <p>{message}</p>}
      {wrongAnswers.length > 0 && (
        <ul className="space-y-3">
          {wrongAnswers.map((wrong) => (
            <li key={wrong.id} className="rounded-lg border border-border p-3">
              <p className="font-medium">
                <MixedText>{wrong.prompt}</MixedText>
              </p>
              <p className="text-sm text-muted-foreground">
                Resposta certa: <MixedText>{wrong.correctAnswer}</MixedText>
              </p>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-3">
        {wrongAnswers.length > 0 && (
          <Link href="/flashcards/meus-erros" className={buttonVariants()}>
            Revisar meus erros
          </Link>
        )}
        <Button variant="outline" onClick={onRestart}>
          Refazer o quiz
        </Button>
      </div>
    </section>
  );
}
