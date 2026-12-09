import Link from "next/link";
import { Button, buttonVariants } from "@/shared/ui/button";

interface SessionEndProps {
  /** True when there was nothing to study to begin with, false when the learner just finished. */
  wasEmpty: boolean;
  onStudyAll: () => void;
}

export function SessionEnd({ wasEmpty, onStudyAll }: SessionEndProps) {
  return (
    <section role="status" className="space-y-4 rounded-xl border border-border p-6 text-center">
      <h2 className="text-xl font-semibold">
        {wasEmpty ? "Nada para revisar hoje" : "Sessão concluída"}
      </h2>
      <p className="text-muted-foreground">
        {wasEmpty
          ? "Todos os cartões estão agendados para outro dia."
          : "Seu progresso foi salvo neste navegador."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={onStudyAll}>Estudar tudo mesmo assim</Button>
        <Link href="/flashcards" className={buttonVariants({ variant: "outline" })}>
          Voltar aos baralhos
        </Link>
      </div>
    </section>
  );
}
