import type { CaseStep, FlowchartCase } from "@/features/flowcharts/model/FlowchartCase";
import { roleOf } from "@/features/hebrew/model/morphology";
import { LETTERS } from "../level1/alphabet";
import { PASSAGE_WORDS, uniqueByText, type LocatedWord } from "../passages/words";

// TODO(conteúdo): rascunho, ainda sem revisão humana. No Hebrew is typed here: every word comes from the
// passages of Genesis (OSHB, S-001). Whether a letter is a prefixed preposition or part of the word is read
// from the analysis of OSHB (the part is a preposition whose lemma is a single letter), and why the vowel
// under it is what it is is read from the vowel signs of the text itself, never decided by hand.

/** How the flowchart ends for a word. */
export type PrepositionEnding = "normal" | "hiriq" | "mirror" | "article" | "root" | "none";

const SHEVA = 0x05b0;
const HIRIQ = 0x05b4;
const SEGOL = 0x05b6;
const PATACH = 0x05b7;
const QAMETS = 0x05b8;
const HATEFS: readonly number[] = [0x05b1, 0x05b2, 0x05b3];
const VOWEL_NAMES: Readonly<Record<number, string>> = {
  [SHEVA]: "shevá",
  [HIRIQ]: "hiriq",
  [SEGOL]: "segol",
  [PATACH]: "patach",
  [QAMETS]: "qamets",
};
const ARTICLE_VOWELS: readonly number[] = [PATACH, QAMETS, SEGOL];
const FIRST_MARK = 0x0591;
const LAST_MARK = 0x05c7;

/** OSHB writes the lemma of a prefixed preposition as a single letter. */
const PREFIX_LETTERS: Readonly<Record<string, string>> = { b: "bet", l: "lamed", k: "kaf" };
const FOUND_NODES: Readonly<Record<string, string>> = { bet: "found-be", lamed: "found-le", kaf: "found-ke" };
const CONJUNCTION_LEMMA = "c";
const THREE_LETTER_IDS = ["bet", "lamed", "kaf"];

/** The signs written under and over the first letter of a text: they come right after it, until the next letter. */
function marksOfFirstLetter(text: string): readonly number[] {
  const codes = [...text].map((character) => character.codePointAt(0) ?? 0).slice(1);
  const end = codes.findIndex((code) => code < FIRST_MARK || code > LAST_MARK);
  return end === -1 ? codes : codes.slice(0, end);
}

const nameOf = (id: string): string => LETTERS.find((candidate) => candidate.id === id)?.name ?? id;

function letterIdOf(text: string): string {
  const first = String.fromCodePoint(text.codePointAt(0) ?? 0);
  return LETTERS.find((candidate) => candidate.letter === first)?.id ?? "";
}

const vowelNameOf = (marks: readonly number[]): string =>
  VOWEL_NAMES[marks.find((mark) => mark in VOWEL_NAMES) ?? 0] ?? "";

interface Classified {
  readonly located: LocatedWord;
  readonly ending: PrepositionEnding;
  /** True when a vav ("and") comes first, so the preposition is the second letter. */
  readonly afterVav: boolean;
  /** The letter that the flowchart is asking about: the first one, or the one after the vav. */
  readonly letterId: string;
  /** The vowel under the preposition, in words, and the letter that comes after it. */
  readonly vowel: string;
  readonly nextLetterId: string;
  /** What is left of the word without the prefix, as it is read. */
  readonly rest: string;
}

type Reason = Exclude<PrepositionEnding, "root" | "none">;

/** Why the preposition has the vowel it has: the rules of Gesenius §102 d-e, §28 a and §35 n. */
function reasonOf(marks: readonly number[], nextMarks: readonly number[], nextLetterId: string): Reason | undefined {
  if (marks.includes(SHEVA)) return "normal";
  if (marks.includes(HIRIQ)) return nextMarks.includes(SHEVA) || nextLetterId === "yod" ? "hiriq" : undefined;
  if (!marks.some((mark) => ARTICLE_VOWELS.includes(mark))) return undefined;
  return nextMarks.some((mark) => HATEFS.includes(mark)) ? "mirror" : "article";
}

/** A word whose first part is a prefixed preposition: the ending is the reason for its vowel. */
function classifyPrefixed(located: LocatedWord, parts: LocatedWord["word"]["parts"], afterVav: boolean): Classified | undefined {
  const [first, ...others] = parts;
  const letterId = PREFIX_LETTERS[first.lemma];
  const marks = marksOfFirstLetter(first.text);
  const nextMarks = marksOfFirstLetter(others[0].text);
  const nextLetterId = letterIdOf(others[0].text);
  const ending = reasonOf(marks, nextMarks, nextLetterId);
  const rest = others.map((part) => part.translit).join("");
  return ending && { located, ending, afterVav, letterId, vowel: vowelNameOf(marks), nextLetterId, rest };
}

/** A word with no prefixed preposition: the first letter is part of the word, or the word has none of the three. */
function classifyUnprefixed(located: LocatedWord): Classified | undefined {
  const { word } = located;
  if (word.parts.some((part) => roleOf(part) === "preposicao")) return undefined;
  const letterId = letterIdOf(word.text);
  const base = { located, afterVav: false, letterId, vowel: "", nextLetterId: "", rest: "" };
  if (THREE_LETTER_IDS.includes(letterId)) return { ...base, ending: "root" };
  return letterId === "vav" ? undefined : { ...base, ending: "none" };
}

function classify(located: LocatedWord): Classified | undefined {
  const { word } = located;
  const afterVav = word.parts.length > 1 && word.parts[0].lemma === CONJUNCTION_LEMMA;
  const parts = afterVav ? word.parts.slice(1) : word.parts;
  const isPrefixed = parts.length > 1 && roleOf(parts[0]) === "preposicao" && parts[0].lemma in PREFIX_LETTERS;
  if (isPrefixed) return classifyPrefixed(located, parts, afterVav);
  return afterVav ? undefined : classifyUnprefixed(located);
}

const step = (nodeId: string, choice: CaseStep["choice"], why: string): CaseStep => ({ nodeId, choice, why });

function openingSteps({ ending, afterVav, letterId }: Classified): readonly CaseStep[] {
  const first = afterVav ? "vav" : letterId;
  const opening = step("start", "next", `Primeiro, olhe a primeira letra da palavra: aqui ela é o ${nameOf(first)}.`);
  if (ending === "none") {
    return [
      opening,
      step("is-prefix-letter", "no", `O ${nameOf(first)} não é uma das três.`),
      step("is-vav", "no", `O ${nameOf(first)} também não é o vav.`),
    ];
  }
  const letterQuestion = step("is-prefix-letter", "yes", `O ${nameOf(letterId)} é uma das três.`);
  if (!afterVav) return [opening, letterQuestion];
  return [
    opening,
    step("is-prefix-letter", "no", "O vav não é uma das três."),
    step("is-vav", "yes", "A primeira letra é o vav."),
    step("take-vav", "next", `Sem o vav, a letra seguinte é o ${nameOf(letterId)}.`),
    letterQuestion,
  ];
}

/** The questions that tell which of the three it is. */
function whichLetterSteps(letterId: string): readonly CaseStep[] {
  const found = step(FOUND_NODES[letterId], "next", `É a preposição do ${nameOf(letterId)}.`);
  if (letterId === "bet") return [step("is-bet", "yes", "Essa letra é o bet."), found];
  const notBet = step("is-bet", "no", "Essa letra não é o bet.");
  if (letterId === "lamed") return [notBet, step("is-lamed", "yes", "Essa letra é o lamed."), found];
  return [notBet, step("is-lamed", "no", "Essa letra não é o lamed: só sobra o kaf."), found];
}

/** The questions about the sign under the preposition. */
function vowelSteps({ ending, letterId, vowel, nextLetterId }: Classified): readonly CaseStep[] {
  const name = nameOf(letterId);
  const next = nameOf(nextLetterId);
  const notSheva = step("look-vowel", "no", `Embaixo do ${name} não há um shevá: há um ${vowel}.`);
  if (ending === "normal") return [step("look-vowel", "yes", `Embaixo do ${name} há um shevá.`)];
  if (ending === "hiriq") {
    return [
      notSheva,
      step("is-hiriq", "yes", `O sinal embaixo do ${name} é um hiriq.`),
      step("before-sheva", "yes", `A letra seguinte (${next}) tem um shevá: por isso a preposição ficou com hiriq.`),
    ];
  }
  const notHiriq = step("is-hiriq", "no", `O sinal embaixo do ${name} não é um hiriq.`);
  if (ending === "mirror") {
    return [notSheva, notHiriq, step("has-hatef", "yes", `A letra seguinte (${next}) é uma gutural com um hatef: a preposição copiou a vogal dele.`)];
  }
  return [
    notSheva,
    notHiriq,
    step("has-hatef", "no", `A letra seguinte (${next}) não tem hatef. Então o artigo se escondeu: o ${vowel} é a vogal dele.`),
  ];
}

function endingSteps(item: Classified): readonly CaseStep[] {
  if (item.ending === "none") return [];
  if (item.ending === "root") {
    const name = nameOf(item.letterId);
    return [step("without-letter", "no", `Sem o ${name}, o que sobra não é uma palavra: o ${name} faz parte de “${item.located.word.translit}”.`)];
  }
  const left = step("without-letter", "yes", `Sem o ${nameOf(item.letterId)}, sobra “${item.rest}”, que é uma palavra.`);
  return [left, ...whichLetterSteps(item.letterId), ...vowelSteps(item)];
}

interface Wanted {
  readonly ending: PrepositionEnding;
  readonly afterVav?: boolean;
  readonly letterId?: string;
  readonly take: number;
}

/** At least one real word for every way the flowchart can end that Genesis has, and the vav that comes before a preposition. */
const WANTED: readonly Wanted[] = [
  { ending: "normal", afterVav: false, take: 2 },
  { ending: "hiriq", afterVav: false, take: 2 },
  { ending: "mirror", take: 1 },
  { ending: "article", afterVav: false, take: 3 },
  { ending: "normal", afterVav: true, take: 1 },
  { ending: "article", afterVav: true, take: 1 },
  { ending: "root", letterId: "bet", take: 1 },
  { ending: "root", letterId: "lamed", take: 1 },
  { ending: "root", letterId: "kaf", take: 1 },
  { ending: "none", take: 2 },
];

const matches = (item: Classified, wanted: Wanted): boolean =>
  item.ending === wanted.ending &&
  (wanted.afterVav === undefined || item.afterVav === wanted.afterVav) &&
  (wanted.letterId === undefined || item.letterId === wanted.letterId);

function toCase(item: Classified): FlowchartCase {
  const { word, reference } = item.located;
  return {
    id: word.id,
    label: `${word.translit} (${reference})`,
    hebrew: word.text,
    steps: [...openingSteps(item), ...endingSteps(item)],
  };
}

const CLASSIFIED: readonly Classified[] = uniqueByText(PASSAGE_WORDS).flatMap((located) => classify(located) ?? []);

/** Where each case ends in the flowchart: the node has the same name as the ending. */
export const PREPOSITION_ENDING_NODE: Readonly<Record<PrepositionEnding, string>> = {
  normal: "normal",
  hiriq: "hiriq",
  mirror: "mirror",
  article: "article",
  root: "root",
  none: "none",
};

export const PREPOSITION_CASES: readonly FlowchartCase[] = WANTED.flatMap((wanted) =>
  CLASSIFIED.filter((item) => matches(item, wanted)).slice(0, wanted.take),
).map(toCase);

/** The classification of every word, for the tests to check against the flowchart. */
export const PREPOSITION_CLASSIFICATION: ReadonlyMap<string, PrepositionEnding> = new Map(
  CLASSIFIED.map((item) => [item.located.word.id, item.ending]),
);
