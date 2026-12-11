import Link from "next/link";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

const MENU = [
  { href: "/", label: "Trilha" },
  { href: "/flashcards", label: "Flash cards" },
  { href: "/quiz", label: "Quiz" },
  { href: "/progresso", label: "Progresso" },
  { href: "/glossario", label: "Glossário" },
] as const;

/**
 * The header stays at the top while the page scrolls (its background is solid, so the page does not
 * show through). On a narrow screen it has two lines (the name and the theme
 * button, then the menu); from the "sm" width on, everything is on one line.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex min-h-14 w-full max-w-3xl flex-wrap items-center gap-x-6 gap-y-0 px-4 py-1.5 sm:py-2">
        <Link
          href="/"
          className="order-1 rounded-sm text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          AlefLab
        </Link>
        <div className="order-2 ms-auto sm:order-3">
          <ThemeToggle />
        </div>
        <nav
          aria-label="Principal"
          className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1.5 sm:order-2 sm:w-auto sm:flex-1 sm:pb-0"
        >
          {MENU.map(({ href, label }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
