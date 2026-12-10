const LINK =
  "underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm";

/** Credits required by the licenses of what the site uses. */
export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-3xl px-4 pb-8 text-xs text-muted-foreground">
      <p>
        Imagens das palavras:{" "}
        <a href="https://github.com/jdecked/twemoji" className={LINK}>
          Twemoji
        </a>
        , © Twitter, Inc. e colaboradores, licença{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" className={LINK}>
          CC BY 4.0
        </a>
        .
      </p>
    </footer>
  );
}
