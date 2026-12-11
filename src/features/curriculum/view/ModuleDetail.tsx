import Link from "next/link";
import { FlowchartView } from "@/features/flowcharts/view/FlowchartView";
import type { Flowchart } from "@/features/flowcharts/model/Flowchart";
import type { FlowchartCase } from "@/features/flowcharts/model/FlowchartCase";
import type { Lesson } from "@/features/lessons/model/Lesson";
import { LessonView } from "@/features/lessons/view/LessonView";
import { DraftNotice } from "@/shared/components/DraftNotice";
import { buttonVariants } from "@/shared/ui/button";
import type { Module, Source } from "../model/Curriculum";
import { isDraft, isModuleAvailable } from "../model/curriculumQueries";

export interface ContentLink {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

interface ModuleDetailProps {
  module: Module;
  levelTitle: string;
  lessons: readonly Lesson[];
  flowcharts: readonly Flowchart[];
  /** Worked examples, by the id of the flowchart they go through. */
  flowchartCases?: Readonly<Record<string, readonly FlowchartCase[]>>;
  decks: readonly ContentLink[];
  quizzes: readonly ContentLink[];
  passages: readonly ContentLink[];
  sources: readonly Source[];
}

function LinkList({
  title,
  hrefBase,
  items,
}: {
  title: string;
  hrefBase: string;
  items: readonly ContentLink[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`${hrefBase}/${item.id}`}
              className="block h-full space-y-1 rounded-xl border border-border p-4 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="font-medium">{item.title}</span>
              <span className="block text-sm text-muted-foreground">{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ModuleDetail({
  module,
  levelTitle,
  lessons,
  flowcharts,
  flowchartCases = {},
  decks,
  quizzes,
  passages,
  sources,
}: ModuleDetailProps) {
  return (
    <article className="space-y-6">
      <Link href="/" className={buttonVariants({ variant: "outline", size: "sm" })}>
        ← Voltar à trilha
      </Link>
      <header className="space-y-2">
        <p className="text-sm text-muted-foreground">{levelTitle}</p>
        <h1 className="text-3xl font-semibold tracking-tight">{module.title}</h1>
        <p className="text-muted-foreground">{module.summary}</p>
      </header>
      {isModuleAvailable(module) ? (
        <>
          {isDraft(module) && <DraftNotice />}
          {lessons.map((lesson) => (
            <LessonView key={lesson.id} lesson={lesson} />
          ))}
          {flowcharts.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-semibold">Fluxogramas</h2>
              {flowcharts.map((flowchart) => (
                <FlowchartView
                  key={flowchart.id}
                  flowchart={flowchart}
                  cases={flowchartCases[flowchart.id]}
                />
              ))}
            </section>
          )}
          <LinkList title="Leituras" hrefBase="/leitura" items={passages} />
          <LinkList title="Baralhos" hrefBase="/flashcards" items={decks} />
          <LinkList title="Quizzes" hrefBase="/quiz" items={quizzes} />
        </>
      ) : (
        <p role="status" className="rounded-xl border border-border p-4">
          Este módulo ainda está sendo preparado. Volte em breve!
        </p>
      )}
      {sources.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Fontes</h2>
          <ul className="space-y-1 text-sm">
            {sources.map((source) => (
              <li key={source.id}>
                {source.url ? (
                  <a href={source.url} className="underline">
                    {source.citation}
                  </a>
                ) : (
                  source.citation
                )}{" "}
                · {source.license}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
