import Link from "next/link";
import { SITE_MENU } from "./siteMenu";

// The same prefix as basePath in next.config.ts: plain <img> tags do not get it automatically.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const LINK =
  "rounded-sm underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** What the content is made from, with the credit that each license asks for (docs/sources.md). */
const SOURCES = [
  {
    what: "Texto, análise e léxico",
    name: "Open Scriptures Hebrew Bible Project",
    href: "https://github.com/openscriptures/morphhb",
    license: "CC BY 4.0",
  },
  {
    what: "Gramática",
    name: "Gesenius' Hebrew Grammar",
    href: "https://en.wikisource.org/wiki/Gesenius%27_Hebrew_Grammar",
    license: "domínio público",
  },
  {
    what: "Imagens das palavras",
    name: "Twemoji",
    href: "https://github.com/jdecked/twemoji",
    license: "CC BY 4.0",
    extra: "© Twitter, Inc. e colaboradores",
  },
] as const;

const HEADING = "text-xs font-semibold tracking-wide text-foreground uppercase";

/**
 * The footer closes every page with three blocks: what the site is, where to go and where the content
 * comes from. It is a band of its own (not fixed), so that it reads as the end of the page.
 */
export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-border bg-card text-sm text-muted-foreground">
      <div className="mx-auto w-full max-w-3xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-[1.2fr_1fr_1.6fr]">
          <section aria-labelledby="footer-about" className="space-y-2">
            <h2 id="footer-about" className="text-lg font-semibold tracking-tight text-foreground">
              AlefLab
            </h2>
            <p className="leading-relaxed">
              Hebraico da Bíblia, passo a passo, para qualquer pessoa. Seu progresso fica só neste
              navegador.
            </p>
          </section>
          <nav aria-labelledby="footer-menu" className="space-y-2">
            <h2 id="footer-menu" className={HEADING}>
              Navegue
            </h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 sm:block sm:space-y-1.5">
              {SITE_MENU.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={LINK}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <section aria-labelledby="footer-sources" className="space-y-2">
            <h2 id="footer-sources" className={HEADING}>
              Fontes e créditos
            </h2>
            <ul className="space-y-1.5">
              {SOURCES.map((source) => (
                <li key={source.name}>
                  {source.what}:{" "}
                  <a href={source.href} className={LINK}>
                    {source.name}
                  </a>
                  {"extra" in source && `, ${source.extra}`}, {source.license}.
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-5 text-xs">
          <p>
            Desenvolvido com{" "}
            {/* The same heart as the pictures of the words (Twemoji), so it looks the same everywhere. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE_PATH}/emoji/2764.svg`}
              alt="amor"
              className="inline size-3.5 align-text-bottom"
            />{" "}
            por Tony Silva
          </p>
          <a href="https://github.com/TonySilva7/aleflab" className={`${LINK} inline-block py-1.5`}>
            Código no GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
