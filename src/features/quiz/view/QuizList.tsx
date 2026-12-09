import Link from "next/link";
import { DraftBadge } from "@/shared/components/DraftNotice";
import type { QuizEntry } from "../model/QuizEntry";

export function QuizList({ entries }: { entries: readonly QuizEntry[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {entries.map(({ quiz, moduleTitle, isDraft }) => (
        <li key={quiz.id}>
          <Link
            href={`/quiz/${quiz.id}`}
            className="block h-full space-y-2 rounded-xl border border-border p-5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <h2 className="text-lg font-semibold">{quiz.title}</h2>
            <p className="text-sm text-muted-foreground">{quiz.description}</p>
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <span>{moduleTitle}</span>
              <span>· {quiz.questions.length} perguntas</span>
              {isDraft && <DraftBadge />}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
