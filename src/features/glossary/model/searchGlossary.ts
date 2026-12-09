import type { GlossaryTerm } from "./GlossaryTerm";

// Only Latin accents are removed: Hebrew signs are combining marks too and must stay.
const LATIN_ACCENTS = /[̀-ͯ]/g;

function simplify(text: string): string {
  return text.normalize("NFD").replace(LATIN_ACCENTS, "").toLowerCase().trim();
}

/** Terms whose name or definition contains the search, ignoring case and accents. */
export function searchGlossary(
  terms: readonly GlossaryTerm[],
  query: string,
): readonly GlossaryTerm[] {
  const wanted = simplify(query);
  if (wanted === "") return terms;
  return terms.filter(
    (term) => simplify(term.term).includes(wanted) || simplify(term.definition).includes(wanted),
  );
}

/** Alphabetical order for Portuguese, ignoring accents and case. */
export function sortGlossary(terms: readonly GlossaryTerm[]): readonly GlossaryTerm[] {
  return [...terms].sort((first, second) =>
    first.term.localeCompare(second.term, "pt-BR", { sensitivity: "base" }),
  );
}
