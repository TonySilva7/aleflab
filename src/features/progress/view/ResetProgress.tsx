import { Button } from "@/shared/ui/button";
import { focusOnMount } from "@/features/quiz/view/focusOnMount";
import type { ResetStatus } from "../viewmodel/useResetProgressViewModel";

interface ResetProgressProps {
  status: ResetStatus;
  onAsk: () => void;
  onCancel: () => void;
  onConfirm: () => void;
}

/** "Start over": a button that first asks, because wiping the progress cannot be undone. */
export function ResetProgress({ status, onAsk, onCancel, onConfirm }: ResetProgressProps) {
  return (
    <section
      aria-labelledby="reset-title"
      className="space-y-3 rounded-3xl border border-border p-6"
    >
      <h2 id="reset-title" className="text-lg font-semibold tracking-tight">
        Começar do zero
      </h2>
      {status === "confirming" ? (
        <div
          role="alertdialog"
          aria-labelledby="reset-question"
          aria-describedby="reset-warning"
          className="space-y-4"
        >
          <p id="reset-question" className="font-medium">
            Quer mesmo apagar o seu progresso?
          </p>
          <p id="reset-warning" className="text-sm text-muted-foreground">
            Isso apaga os cartões estudados, os seus erros, a sequência de dias e as notas dos
            quizzes. Não dá para desfazer.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button ref={focusOnMount} variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={onConfirm}>
              Sim, apagar tudo
            </Button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            Apague tudo o que você estudou neste navegador e comece de novo.
          </p>
          <Button variant="outline" onClick={onAsk}>
            Zerar meu progresso
          </Button>
        </>
      )}
      {status === "done" && (
        <p role="status" className="text-sm font-medium">
          Pronto! O seu progresso foi apagado. Você pode começar do zero.
        </p>
      )}
      {status === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          Não foi possível apagar tudo neste navegador. O armazenamento pode estar desativado.
        </p>
      )}
    </section>
  );
}
