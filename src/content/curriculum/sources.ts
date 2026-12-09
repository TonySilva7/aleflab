import type { Source } from "@/features/curriculum/model/Curriculum";

/** Mirror of docs/sources.md: the only places new content may come from (decision D-031). */
export const SOURCES: readonly Source[] = [
  {
    id: "S-001",
    citation: "Open Scriptures Hebrew Bible (OSHB)",
    url: "https://github.com/openscriptures/morphhb",
    license: "CC BY 4.0 (lemas e morfologia); texto do Códice de Leningrado em domínio público",
  },
  {
    id: "S-002",
    citation: "STEPBible-Data (STEP Bible)",
    url: "https://github.com/STEPBible/STEPBible-Data",
    license: "CC BY 4.0",
  },
  {
    id: "S-003",
    citation: "Open Scriptures HebrewLexicon (Brown-Driver-Briggs e Strong)",
    url: "https://github.com/openscriptures/HebrewLexicon",
    license: "CC BY 4.0; textos de Brown, Driver, Briggs e Strong em domínio público",
  },
  {
    id: "S-005",
    citation: "Unicode Character Database (nomes dos caracteres hebraicos)",
    url: "https://www.unicode.org/license.txt",
    license: "Unicode License v3",
  },
  {
    id: "S-004",
    citation: "Gesenius' Hebrew Grammar, ed. Kautzsch, trad. Cowley (2ª ed. inglesa, 1910)",
    url: "https://en.wikisource.org/wiki/Gesenius%27_Hebrew_Grammar",
    license: "Domínio público, segundo a página",
  },
];
