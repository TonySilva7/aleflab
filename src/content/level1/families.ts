// Revisado por uma pessoa (D-071). Families follow Gesenius §6 (gutturals, sibilants) and §12 and §13
// (the letters bet, gimel, dalet, kaf, pe and tav, which take the dagesh lene). Source S-004.
export interface ConsonantFamily {
  readonly id: "guturais" | "sibilantes" | "begadkefat";
  readonly title: string;
  readonly summary: string;
  /** Ids of the letters of the family, as in alphabet.ts. */
  readonly letterIds: readonly string[];
}

export const CONSONANT_FAMILIES: readonly ConsonantFamily[] = [
  {
    id: "guturais",
    title: "Guturais",
    summary: "Letras feitas na garganta. Têm regras especiais.",
    letterIds: ["alef", "he", "chet", "ayin"],
  },
  {
    id: "sibilantes",
    title: "Sibilantes",
    summary: "Letras com som de “s” ou de “ch”.",
    letterIds: ["zayin", "samech", "tzadi", "shin"],
  },
  {
    id: "begadkefat",
    title: "Begadkefat",
    summary: "Seis letras com dois sons: um duro, com o pontinho dentro, e um suave, sem ele.",
    letterIds: ["bet", "gimel", "dalet", "kaf", "pe", "tav"],
  },
];
