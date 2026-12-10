"use client";

import Link from "next/link";
import { useState } from "react";
import type { Curriculum } from "@/features/curriculum/model/Curriculum";
import type { Deck } from "@/features/flashcards/model/Card";
import { ClientOnly } from "@/shared/components/ClientOnly";
import type { LevelProgress, ModuleProgress } from "../model/progressOverview";
import { useProgressViewModel } from "../viewmodel/useProgressViewModel";
import { useResetProgressViewModel } from "../viewmodel/useResetProgressViewModel";
import { ResetProgress } from "./ResetProgress";

const percentText = (value: number | undefined): string =>
  value === undefined ? "ainda sem dados" : `${value}%`;

function ProgressBar({ label, value, max }: { label: string; value: number; max: number }) {
  const percent = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-2 w-full overflow-hidden rounded-full bg-muted"
    >
      <div className="h-full bg-foreground" style={{ width: `${percent}%` }} />
    </div>
  );
}

function ModuleRow({ module }: { module: ModuleProgress }) {
  return (
    <li className="space-y-1 border-t border-border pt-3 text-sm">
      <Link
        href={`/modulos/${module.moduleId}`}
        className="inline-block py-1.5 font-medium hover:underline"
      >
        {module.title}
      </Link>
      <ProgressBar
        label={`Cartões estudados em ${module.title}`}
        value={module.cardsStudied}
        max={module.cardsTotal}
      />
      <p className="text-muted-foreground">
        {module.cardsTotal === 0
          ? "Sem cartões"
          : `${module.cardsStudied} de ${module.cardsTotal} cartões estudados, ${module.cardsLearned} bem aprendidos`}
        {" · "}acertos nos cartões: {percentText(module.accuracyPercent)}
        {module.quizzesTotal > 0 &&
          ` · quiz: ${module.quizzesDone} de ${module.quizzesTotal} feitos, nota ${percentText(module.quizPercent)}`}
      </p>
    </li>
  );
}

function LevelSection({ level }: { level: LevelProgress }) {
  return (
    <section
      aria-labelledby={`level-${level.levelId}`}
      className="space-y-3 rounded-xl border border-border p-5"
    >
      <h2 id={`level-${level.levelId}`} className="text-xl font-semibold">
        Nível {level.order} · {level.title}
      </h2>
      <ProgressBar
        label={`Cartões estudados no nível ${level.order}`}
        value={level.cardsStudied}
        max={level.cardsTotal}
      />
      <p className="text-sm">
        {level.cardsStudied} de {level.cardsTotal} cartões estudados · {level.cardsLearned} bem
        aprendidos · {level.quizzesDone} de {level.quizzesTotal} quizzes feitos
      </p>
      <ul className="space-y-3">
        {level.modules.map((module) => (
          <ModuleRow key={module.moduleId} module={module} />
        ))}
      </ul>
    </section>
  );
}

function Dashboard({ curriculum, decks }: { curriculum: Curriculum; decks: readonly Deck[] }) {
  const overview = useProgressViewModel(curriculum, decks);
  return (
    <div className="space-y-6">
      <section aria-label="Sequência de estudo" className="rounded-xl border border-border p-5">
        <p className="text-3xl font-semibold">
          {overview.streak} {overview.streak === 1 ? "dia seguido" : "dias seguidos"}
        </p>
        <p className="text-sm text-muted-foreground">
          {overview.studyDays === 0
            ? "Estude um cartão ou termine um quiz para começar a sua sequência."
            : overview.studyDays === 1
              ? "Você já estudou em 1 dia."
              : `Você já estudou em ${overview.studyDays} dias diferentes.`}
        </p>
      </section>
      <section aria-labelledby="weak-title" className="space-y-2">
        <h2 id="weak-title" className="text-xl font-semibold">
          Para reforçar
        </h2>
        {overview.weakPoints.length === 0 ? (
          <p className="text-muted-foreground">
            Nada para reforçar por enquanto. Os pontos fracos aparecem aqui quando você errar
            bastante num assunto.
          </p>
        ) : (
          <ul className="list-disc space-y-1 ps-6">
            {overview.weakPoints.map((module) => (
              <li key={module.moduleId}>
                <Link href={`/modulos/${module.moduleId}`} className="inline-block py-1 underline">
                  {module.title}
                </Link>
                : acertos nos cartões {percentText(module.accuracyPercent)}, quiz{" "}
                {percentText(module.quizPercent)}
              </li>
            ))}
          </ul>
        )}
      </section>
      {overview.levels.map((level) => (
        <LevelSection key={level.levelId} level={level} />
      ))}
    </div>
  );
}

interface ProgressScreenProps {
  curriculum: Curriculum;
  decks: readonly Deck[];
}

/** The dashboard and, below it, the way to start over. Wiping reloads the dashboard from storage. */
function ProgressContent({ curriculum, decks }: ProgressScreenProps) {
  const [resets, setResets] = useState(0);
  const reset = useResetProgressViewModel(() => setResets((count) => count + 1));
  return (
    <div className="space-y-6">
      <Dashboard key={resets} curriculum={curriculum} decks={decks} />
      <ResetProgress
        status={reset.status}
        onAsk={reset.ask}
        onCancel={reset.cancel}
        onConfirm={reset.confirm}
      />
    </div>
  );
}

export function ProgressScreen({ curriculum, decks }: ProgressScreenProps) {
  return (
    <ClientOnly fallback={<p className="text-muted-foreground">Carregando o seu progresso…</p>}>
      <ProgressContent curriculum={curriculum} decks={decks} />
    </ClientOnly>
  );
}
