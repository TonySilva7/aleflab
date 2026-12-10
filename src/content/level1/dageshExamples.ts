import { dageshVerdicts, softLetters, type DageshReason } from "@/features/hebrew/model/dagesh";
import { GENESIS_PASSAGES } from "../passages/genesis1";
import { LETTERS } from "./alphabet";
import { GESENIUS_DAGESH_WORDS } from "./geseniusDagesh";

// TODO(conteúdo): draft (docs/content-todo.md). The rules are those of Gesenius §12, §13, §20 and
// §21 (S-004). Every example is classified by the code in features/hebrew/model/dagesh.ts, never
// by hand, and shows the neighbors that decide the answer. Words come from the passages of
// Genesis (OSHB, S-001) and from Gesenius §13 b.
export type DageshExampleKind = "forte" | "leve" | "suave";

export interface DageshExample {
  readonly id: string;
  /** Where the word is, for instance "Gênesis 1:14". */
  readonly reference: string;
  /** The word before, when it is what decides the answer. */
  readonly previous?: { readonly text: string; readonly translit: string };
  readonly word: { readonly text: string; readonly translit: string; readonly meaning?: string };
  readonly letter: string;
  readonly letterName: string;
  /** True when the word is the first of the text, so there is no word before it. */
  readonly startsText?: boolean;
  readonly kind: DageshExampleKind;
  /** Why, in plain words, naming the letters and words that decide it. */
  readonly why: string;
}

const nameOf = (letter: string): string => LETTERS.find((candidate) => candidate.letter === letter)?.name ?? letter;

function reasonText(reason: DageshReason, letterName: string, previous: string | undefined): string {
  switch (reason) {
    case "not-bgdkpt":
      return `O ${letterName} não é uma das seis letras (bet, gimel, dalet, kaf, pe, tav). Nas outras, o ponto só pode ser dagesh forte: a letra é dobrada.`;
    case "after-vowel":
      return `Logo antes do ${letterName} há uma vogal. Ponto depois de uma vogal é dagesh forte: a letra é dobrada.`;
    case "after-silent-sheva":
      return `Antes do ${letterName} não há vogal, só um shevá parado. Ponto sem vogal antes dele é dagesh leve: a letra soa dura.`;
    case "word-start-after-consonant":
      return `O ${letterName} começa a palavra, e a palavra de antes${previous ? ` (${previous})` : ""} termina numa consoante sem vogal. Nesse caso o ponto é dagesh leve: a letra soa dura.`;
    case "text-start":
      return `O ${letterName} é a primeira letra do texto. No começo do texto, o ponto é dagesh leve: a letra soa dura.`;
  }
}

const SOFT_WHY = (letterName: string) =>
  `Logo antes do ${letterName} há uma vogal, e a letra não tem ponto. Depois de uma vogal, a letra fica suave (sem dagesh).`;

interface Pick {
  readonly reference: string;
  /** Position of the word in the verse, starting at 0. */
  readonly index: number;
}

// The cases below were chosen to show every rule, with the neighbors that decide each one.
const PICKS: readonly Pick[] = [
  { reference: "Gênesis 1:4", index: 5 },
  { reference: "Gênesis 1:5", index: 12 },
  { reference: "Gênesis 1:14", index: 9 },
  { reference: "Gênesis 1:1", index: 4 },
  { reference: "Gênesis 1:2", index: 13 },
  { reference: "Gênesis 1:14", index: 10 },
  { reference: "Gênesis 1:1", index: 0 },
  { reference: "Gênesis 1:1", index: 1 },
  { reference: "Gênesis 1:14", index: 4 },
  { reference: "Gênesis 1:14", index: 7 },
  { reference: "Gênesis 1:2", index: 6 },
  { reference: "Gênesis 1:4", index: 4 },
  { reference: "Gênesis 1:14", index: 6 },
  { reference: "Gênesis 1:26", index: 6 },
];

function fromPick({ reference, index }: Pick): DageshExample | undefined {
  const verse = GENESIS_PASSAGES.flatMap((passage) => passage.verses).find((candidate) => candidate.reference === reference);
  const word = verse?.words[index];
  if (!verse || !word) return undefined;
  const before = verse.words[index - 1];
  const [verdict] = dageshVerdicts(word.text, { previousWord: before?.text });
  const base = { id: `${reference}-${index}`, reference, word: { text: word.text, translit: word.translit, meaning: word.meaning } };
  if (verdict) {
    const letterName = nameOf(verdict.letter);
    const decidedByPrevious = verdict.reason === "word-start-after-consonant" && before;
    return {
      ...base,
      previous: decidedByPrevious ? { text: before.text, translit: before.translit } : undefined,
      startsText: verdict.reason === "text-start",
      letter: verdict.letter,
      letterName,
      kind: verdict.kind,
      why: reasonText(verdict.reason, letterName, before?.translit),
    };
  }
  const [soft] = softLetters(word.text);
  if (!soft) return undefined;
  const letterName = nameOf(soft.letter);
  return { ...base, letter: soft.letter, letterName, kind: "suave", why: SOFT_WHY(letterName) };
}

const FROM_GESENIUS: readonly DageshExample[] = GESENIUS_DAGESH_WORDS.map(({ text, translit, kind }, index) => {
  const [verdict] = dageshVerdicts(text);
  const letter = verdict?.letter ?? "";
  const letterName = nameOf(letter);
  const reason = verdict ? reasonText(verdict.reason, letterName, undefined) : "";
  return { id: `gesenius-13-${index}`, reference: "Gesenius §13", word: { text, translit }, letter, letterName, kind, why: reason };
});

/** Examples in the order a learner should meet them: soft, strong, light. */
export const DAGESH_EXAMPLES: readonly DageshExample[] = [...PICKS.flatMap((pick) => fromPick(pick) ?? []), ...FROM_GESENIUS];

export const DAGESH_KIND_LABELS: Readonly<Record<DageshExampleKind, string>> = {
  forte: "Dagesh forte",
  leve: "Dagesh leve",
  suave: "Sem dagesh (letra suave)",
};
