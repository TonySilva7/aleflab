import { useState } from "react";
import type { GlossaryTerm } from "../model/GlossaryTerm";
import { searchGlossary, sortGlossary } from "../model/searchGlossary";

/** The search box and the terms it shows. The sorted list does not depend on the search. */
export function useGlossaryViewModel(terms: readonly GlossaryTerm[]) {
  const [query, setQuery] = useState("");
  const [sorted] = useState(() => sortGlossary(terms));
  const found = searchGlossary(sorted, query);
  return { query, setQuery, found, total: terms.length };
}
