import Link from "next/link";
import { DraftBadge } from "@/shared/components/DraftNotice";
import { toneAt } from "@/shared/ui/tones";
import type { QuizEntry } from "../model/QuizEntry";

export function QuizList({ entries }: { entries: readonly QuizEntry[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {entries.map(({ quiz, moduleTitle, isDraft }, index) => (
        <li key={quiz.id}>
          <Link
            href={`/quiz/${quiz.id}`}
            className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-18px_rgb(0_0_0/0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className={`flex size-11 items-center justify-center rounded-2xl text-lg font-semibold text-tone-ink ${toneAt(index).tint}`}
            >
              {quiz.questions.length}
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight">{quiz.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{quiz.description}</p>
            </div>
            <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span>{moduleTitle}</span>
              <span>{quiz.questions.length} perguntas</span>
              {isDraft && <DraftBadge />}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
