"use client";

import type { Passage } from "@/features/hebrew/model/Passage";
import type { ReadingNote } from "../model/ReadingNote";
import { audioSlug } from "@/shared/lib/audioSlug";
import { PlayButton } from "@/shared/components/PlayButton";
import { useReadingViewModel } from "../viewmodel/useReadingViewModel";
import { HighlightLegend } from "./HighlightLegend";
import { ReadingControls } from "./ReadingControls";
import { WordButton } from "./WordButton";
import { WordPanel } from "./WordPanel";

interface ReadingScreenProps {
  passage: Passage;
  notes: readonly ReadingNote[];
  translation?: string;
  /** A recording of the passage read slowly (a path inside public/audio). */
  audio?: string;
  /** The recordings of words, by the name that audioSlug gives to their transliteration. */
  wordAudio?: Readonly<Record<string, string>>;
}

export function ReadingScreen({
  passage,
  notes,
  translation,
  audio,
  wordAudio,
}: ReadingScreenProps) {
  const viewModel = useReadingViewModel(passage, notes, translation);
  const isChecking = viewModel.mode === "check";
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">{viewModel.title}</h1>
      {audio && (
        <PlayButton
          src={audio}
          label={`Ouvir a leitura de ${viewModel.title}, devagar`}
          text="Ouvir a leitura"
        />
      )}
      <ReadingControls
        mode={viewModel.mode}
        layers={viewModel.layers}
        hasTranslation={viewModel.hasTranslation}
        onToggleLayer={viewModel.toggleLayer}
        onStartChecking={viewModel.startChecking}
        onBackToReading={viewModel.backToReading}
      />
      {viewModel.layers.highlights && <HighlightLegend />}
      {viewModel.verses.map((verse) => (
        <section key={verse.reference} aria-label={verse.reference} className="space-y-1">
          <h2 className="text-sm text-muted-foreground">{verse.reference}</h2>
          <p dir="rtl" className="flex flex-wrap items-start justify-start gap-x-1 gap-y-3">
            {verse.words.map((word) => (
              <WordButton
                key={word.id}
                word={word}
                isInteractive={isChecking}
                onSelect={viewModel.selectWord}
              />
            ))}
          </p>
        </section>
      ))}
      {viewModel.translation && (
        <section aria-label="Tradução" className="rounded-xl border border-border bg-muted p-4">
          <h2 className="font-medium">Tradução livre</h2>
          <p className="mt-1 leading-relaxed">{viewModel.translation}</p>
        </section>
      )}
      {isChecking && (
        <WordPanel
          detail={viewModel.selected}
          audio={viewModel.selected && wordAudio?.[audioSlug(viewModel.selected.translit)]}
        />
      )}
    </div>
  );
}
