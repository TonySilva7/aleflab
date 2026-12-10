import { Button } from "@/shared/ui/button";
import type { Deck } from "../model/Card";
import { useFlashcardsViewModel } from "../viewmodel/useFlashcardsViewModel";
import { FlashcardCard } from "./FlashcardCard";
import { RatingButtons } from "./RatingButtons";
import { ratingForKey } from "./ratingLabels";
import { SessionEnd } from "./SessionEnd";

const MODE_LABELS = { due: "Revisão de hoje", all: "Estudando tudo" } as const;

export function StudySession({ deck }: { deck: Deck }) {
  const viewModel = useFlashcardsViewModel(deck);
  const { currentCard, queueSize, position } = viewModel;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const rating = ratingForKey(event.key);
    if (rating) viewModel.rate(rating);
  };

  return (
    <div role="group" aria-label="Sessão de estudo" onKeyDown={handleKeyDown} className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{viewModel.deckTitle}</h1>
          <p className="text-sm text-muted-foreground">
            {MODE_LABELS[viewModel.mode]}
            {currentCard && ` · Cartão ${position + 1} de ${queueSize}`}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => viewModel.startSession("all")}>
          Estudar tudo
        </Button>
      </header>
      {currentCard && (
        <div
          role="progressbar"
          aria-label="Progresso da sessão"
          aria-valuemin={0}
          aria-valuemax={queueSize}
          aria-valuenow={position}
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-tone-sage transition-[width] duration-500"
            style={{ width: `${(position / queueSize) * 100}%` }}
          />
        </div>
      )}
      {viewModel.hasSaveError && (
        <p
          role="alert"
          className="rounded-lg border border-destructive p-3 text-sm text-destructive"
        >
          Não foi possível salvar o progresso neste navegador. O armazenamento pode estar
          desativado.
        </p>
      )}
      {currentCard ? (
        <>
          <FlashcardCard
            card={currentCard}
            isFlipped={viewModel.isFlipped}
            onFlip={viewModel.flip}
          />
          <RatingButtons isEnabled={viewModel.isFlipped} onRate={viewModel.rate} />
        </>
      ) : (
        <SessionEnd wasEmpty={queueSize === 0} onStudyAll={() => viewModel.startSession("all")} />
      )}
    </div>
  );
}
