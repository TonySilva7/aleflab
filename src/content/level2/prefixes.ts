// TODO(conteúdo): draft (docs/content-todo.md). The prefixes are built from Unicode code points
// (S-005), never typed. Meanings follow Gesenius §35 (the article), §102 (the prefixed
// prepositions: "בְּ in, at, with. לְ towards, to, for. כְּ like, as, according to") and §104
// (the conjunction vav), S-004. The preposition "from" is §101 and §102.
const cp = (...codes: readonly number[]): string => String.fromCodePoint(...codes);

export type PrefixRole = "artigo" | "conjuncao" | "preposicao";

export interface Prefix {
  readonly id: string;
  readonly hebrew: string;
  readonly translit: string;
  readonly role: PrefixRole;
  readonly meaning: string;
  readonly source: string;
}

export const PREFIXES: readonly Prefix[] = [
  { id: "artigo", hebrew: cp(0x05d4, 0x05b7), translit: "ha", role: "artigo", meaning: "o; a; os; as", source: "Gesenius §35" },
  { id: "conjuncao", hebrew: cp(0x05d5, 0x05b0), translit: "ve", role: "conjuncao", meaning: "e", source: "Gesenius §104" },
  { id: "em", hebrew: cp(0x05d1, 0x05bc, 0x05b0), translit: "be", role: "preposicao", meaning: "em; com", source: "Gesenius §102" },
  { id: "para", hebrew: cp(0x05dc, 0x05b0), translit: "le", role: "preposicao", meaning: "para; a", source: "Gesenius §102" },
  { id: "como", hebrew: cp(0x05db, 0x05bc, 0x05b0), translit: "ke", role: "preposicao", meaning: "como; conforme", source: "Gesenius §102" },
  { id: "de", hebrew: cp(0x05de, 0x05b4), translit: "mi", role: "preposicao", meaning: "de; desde", source: "Gesenius §101 e §102" },
];

export function prefixesWithRole(role: PrefixRole): readonly Prefix[] {
  return PREFIXES.filter((prefix) => prefix.role === role);
}
