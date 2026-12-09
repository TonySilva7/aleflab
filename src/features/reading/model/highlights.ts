import { roleOf, type PartRole } from "@/features/hebrew/model/morphology";
import type { PassageWord } from "@/features/hebrew/model/Passage";
import { splitLetters } from "@/features/hebrew/model/splitLetters";

export type HighlightId =
  | "artigo"
  | "objeto-direto"
  | "preposicao"
  | "conjuncao"
  | "gutural"
  | "patach-furtivo"
  | "bet-dagesh"
  | "bet-sem-dagesh"
  | "maqef";

export interface Highlight {
  readonly id: HighlightId;
  readonly label: string;
  /** What to observe, in plain language. */
  readonly hint: string;
}

/** Listed in priority order: the first one that applies to a word gives its underline. */
export const HIGHLIGHTS: readonly Highlight[] = [
  { id: "artigo", label: "artigo", hint: "O artigo (“o”, “a”) fica grudado na palavra." },
  {
    id: "objeto-direto",
    label: "objeto direto",
    hint: "Esta palavrinha marca o objeto direto e não se traduz.",
  },
  {
    id: "preposicao",
    label: "preposição",
    hint: "Uma preposição (“em”, “para”, “de”) está grudada na palavra.",
  },
  { id: "conjuncao", label: "conjunção", hint: "A conjunção “e” está grudada na palavra." },
  {
    id: "gutural",
    label: "gutural",
    hint: "Há uma gutural aqui: ela leva um shevá composto (hatef), ou o artigo se alonga diante dela.",
  },
  {
    id: "patach-furtivo",
    label: "patach furtivo",
    hint: "A letra do fim é uma gutural: o patach é lido antes dela.",
  },
  { id: "bet-dagesh", label: "bet com dagesh", hint: "Bet com dagesh soa b." },
  { id: "bet-sem-dagesh", label: "bet sem dagesh", hint: "Bet sem dagesh soa v." },
  {
    id: "maqef",
    label: "maqef",
    hint: "O maqef liga esta palavra à próxima: elas se leem juntas.",
  },
];

const ROLE_HIGHLIGHT: Readonly<Partial<Record<PartRole, HighlightId>>> = {
  artigo: "artigo",
  "objeto-direto": "objeto-direto",
  preposicao: "preposicao",
  conjuncao: "conjuncao",
};

const HATEF = /[ֱ-ֳ]/;
const KAMATZ = "ָ";
const PATACH = "ַ";
const DAGESH = "ּ";
const BET = "ב";
const FURTIVE_LETTERS = ["ח", "ע"];

const hasGutturalFeature = (word: PassageWord): boolean =>
  HATEF.test(word.text) ||
  word.parts.some((part) => roleOf(part) === "artigo" && part.text.endsWith(KAMATZ));

function hasFurtivePatach(word: PassageWord): boolean {
  const last = splitLetters(word.text).at(-1) ?? "";
  const isGutturalEnd =
    FURTIVE_LETTERS.includes(last[0]) || (last[0] === "ה" && last.includes(DAGESH));
  return isGutturalEnd && last.includes(PATACH);
}

function betHighlights(word: PassageWord): readonly HighlightId[] {
  const bets = splitLetters(word.text).filter((letter) => letter.startsWith(BET));
  return [
    ...(bets.some((bet) => bet.includes(DAGESH)) ? (["bet-dagesh"] as const) : []),
    ...(bets.some((bet) => !bet.includes(DAGESH)) ? (["bet-sem-dagesh"] as const) : []),
  ];
}

/** What is worth noticing in a word, in priority order. Calculated from the OSHB roles and the letters. */
export function highlightsOf(word: PassageWord, followedByMaqef: boolean): readonly Highlight[] {
  const ids = new Set<HighlightId>(
    word.parts.flatMap((part) => ROLE_HIGHLIGHT[roleOf(part)] ?? []),
  );
  if (hasGutturalFeature(word)) ids.add("gutural");
  if (hasFurtivePatach(word)) ids.add("patach-furtivo");
  betHighlights(word).forEach((id) => ids.add(id));
  if (followedByMaqef) ids.add("maqef");
  return HIGHLIGHTS.filter((highlight) => ids.has(highlight.id));
}
