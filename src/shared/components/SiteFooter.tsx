// The same prefix as basePath in next.config.ts: plain <img> tags do not get it automatically.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const LINK =
  "underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm";

/** Credits required by the licenses of what the site uses. */
export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-3xl space-y-1 px-4 pb-8 text-xs text-muted-foreground">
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
