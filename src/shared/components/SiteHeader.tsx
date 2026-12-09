import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const FOCUS_RING =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className={`text-lg font-semibold tracking-tight ${FOCUS_RING}`}>
            AlefLab
          </Link>
          <nav aria-label="Principal" className="flex items-center gap-4">
            <Link href="/" className={`text-sm hover:underline ${FOCUS_RING}`}>
              Trilha
            </Link>
            <Link href="/flashcards" className={`text-sm hover:underline ${FOCUS_RING}`}>
              Flash cards
            </Link>
            <Link href="/quiz" className={`text-sm hover:underline ${FOCUS_RING}`}>
              Quiz
            </Link>
            <Link href="/glossario" className={`text-sm hover:underline ${FOCUS_RING}`}>
              Glossário
            </Link>
          </nav>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
