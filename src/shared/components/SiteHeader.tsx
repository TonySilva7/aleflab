import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const FOCUS_RING =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex min-h-14 w-full max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <Link href="/" className={`text-lg font-semibold tracking-tight ${FOCUS_RING}`}>
            AlefLab
          </Link>
          <nav aria-label="Principal" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/" className={`text-sm whitespace-nowrap hover:underline ${FOCUS_RING}`}>
              Trilha
            </Link>
            <Link
              href="/flashcards"
              className={`text-sm whitespace-nowrap hover:underline ${FOCUS_RING}`}
            >
              Flash cards
            </Link>
            <Link
              href="/quiz"
              className={`text-sm whitespace-nowrap hover:underline ${FOCUS_RING}`}
            >
              Quiz
            </Link>
            <Link
              href="/progresso"
              className={`text-sm whitespace-nowrap hover:underline ${FOCUS_RING}`}
            >
              Progresso
            </Link>
            <Link
              href="/glossario"
              className={`text-sm whitespace-nowrap hover:underline ${FOCUS_RING}`}
            >
              Glossário
            </Link>
          </nav>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
