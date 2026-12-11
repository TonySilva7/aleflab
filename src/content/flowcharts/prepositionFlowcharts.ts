import type { Flowchart } from "@/features/flowcharts/model/Flowchart";
import { LETTERS } from "../level1/alphabet";
import { PREFIXES } from "../level2/prefixes";

// TODO(conteúdo): rascunho, ainda sem revisão humana (docs/content-todo.md). The rules come from Gesenius
// (S-004): §102 c-e (the prefixed prepositions bet, kaf and lamed are pointed with shewa; before a consonant with
// simple shewa they take hireq, §28 a; before a hatef they take the vowel of the hatef; before the article
// the he is dropped and they take its vowel, §35 n). The rule of thumb "take the letter off and see if a
// word is left" is a teaching aid written for this site, not a rule of the grammar, and it does not cover
// every case: the qamets before some infinitives, pronoun endings and mah (§102 f-l) is left out on purpose,
// and so is the prefixed "from" (mem), because many words begin with a mem that is part of the word.
// Letters and vowel signs are built from code points, never typed.
const cp = (...codes: readonly number[]): string => String.fromCodePoint(...codes);
const letter = (id: string): string => LETTERS.find((candidate) => candidate.id === id)?.letter ?? "";
/** A vowel sign alone is shown on a dotted circle, so that it can be seen. */
const sign = (code: number): string => cp(0x25cc, code);

const SHEVA = sign(0x05b0);
const HIRIQ = sign(0x05b4);
const PATACH = sign(0x05b7);
const QAMETS = sign(0x05b8);
const SEGOL = sign(0x05b6);
const HATEFS = [0x05b2, 0x05b1, 0x05b3].map(sign).join(" ");

const quoted = (meaning: string): string =>
  meaning
    .split("; ")
    .map((option) => `“${option}”`)
    .join(" ou ");

function found(prefixId: string): string {
  const prefix = PREFIXES.find((candidate) => candidate.id === prefixId);
  if (!prefix) return "";
  return `É a preposição ${prefix.hebrew} (${prefix.translit}), que quer dizer ${quoted(prefix.meaning)}. Ela é inseparável: se gruda na palavra e não vive sozinha. Agora veja a vogal dela.`;
}

const THREE_LETTERS = ["bet", "lamed", "kaf"].map(letter).join(" ");
const GUTTURALS = ["alef", "he", "chet", "ayin"].map(letter).join(" ");

export const INSEPARABLE_PREPOSITIONS: Flowchart = {
  id: "inseparable-prepositions",
  title: "Preposições inseparáveis: qual é, e por que a vogal dela mudou?",
  description:
    "Descubra a preposição grudada (“em”, “para”, “como”) e entenda o sinal embaixo dela. Uma dica prática: ela não cobre todos os casos.",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Olhe a primeira letra da palavra.", next: "is-prefix-letter" },
    {
      id: "is-prefix-letter",
      kind: "question",
      text: `A primeira letra é uma destas três: ${THREE_LETTERS} (bet, lamed, kaf)?`,
      yes: "without-letter",
      no: "is-vav",
    },
    {
      id: "is-vav",
      kind: "question",
      text: `A primeira letra é o vav ${letter("vav")} (“e”)?`,
      yes: "take-vav",
      no: "none",
    },
    {
      id: "take-vav",
      kind: "action",
      text: "O vav quer dizer “e” e pode vir antes de uma preposição. Tire o vav e olhe a letra seguinte.",
      next: "is-prefix-letter",
    },
    {
      id: "without-letter",
      kind: "question",
      text: "Tire essa primeira letra. O que sobra é uma palavra que existe?",
      yes: "is-bet",
      no: "root",
    },
    { id: "is-bet", kind: "question", text: `A letra que você tirou é o bet ${letter("bet")}?`, yes: "found-be", no: "is-lamed" },
    { id: "is-lamed", kind: "question", text: `A letra que você tirou é o lamed ${letter("lamed")}?`, yes: "found-le", no: "found-ke" },
    { id: "found-be", kind: "action", text: found("em"), next: "look-vowel" },
    { id: "found-le", kind: "action", text: found("para"), next: "look-vowel" },
    { id: "found-ke", kind: "action", text: found("como"), next: "look-vowel" },
    {
      id: "look-vowel",
      kind: "question",
      text: `Olhe o sinal embaixo da preposição. É um shevá (${SHEVA})?`,
      yes: "normal",
      no: "is-hiriq",
    },
    {
      id: "is-hiriq",
      kind: "question",
      text: `O sinal é um hiriq (${HIRIQ})?`,
      yes: "before-sheva",
      no: "has-hatef",
    },
    {
      id: "before-sheva",
      kind: "question",
      text: "A letra que vem depois da preposição tem um shevá, ou é um yod?",
      yes: "hiriq",
      no: "other",
    },
    {
      id: "has-hatef",
      kind: "question",
      text: `A letra que vem depois é uma gutural (${GUTTURALS}) com um hatef (${HATEFS})?`,
      yes: "mirror",
      no: "article",
    },
    {
      id: "normal",
      kind: "end",
      text: "É a forma normal: preposição com shevá, sem artigo. Lê-se be, le ou ke, e a palavra segue com a vogal dela.",
    },
    {
      id: "hiriq",
      kind: "end",
      text: `A preposição trocou o shevá por um hiriq (${HIRIQ}). Dois shevás não ficam juntos no começo da palavra: como a letra seguinte já tem um, a preposição ganha uma vogal. Se for o yod, ele fica sem vogal e se lê junto, como em bi.`,
    },
    {
      id: "mirror",
      kind: "end",
      text: `Antes de um hatef, a preposição troca o shevá pela vogal do próprio hatef: patach (${PATACH}), segol (${SEGOL}) ou qamets (${QAMETS}). É só a regra da gutural, e não precisa de artigo.`,
    },
    {
      id: "article",
      kind: "end",
      text: `Provavelmente o artigo (ha) está escondido: o he dele caiu e a preposição ficou com a vogal dele, patach (${PATACH}), qamets (${QAMETS}) ou segol (${SEGOL}). Em geral a letra seguinte ganha um dagesh forte (um pontinho). Antes de ${letter("alef")} e ${letter("resh")} ela não ganha, e a vogal é o qamets.`,
    },
    {
      id: "other",
      kind: "end",
      text: "Não é nenhuma das formas mais comuns. Confira a palavra no glossário: pode ser outra palavra, ou uma regra que este fluxograma não cobre.",
    },
    {
      id: "root",
      kind: "end",
      text: "Essa letra faz parte da própria palavra: ela não é uma preposição grudada.",
    },
    {
      id: "none",
      kind: "end",
      text: "A palavra não começa com uma preposição inseparável. Algumas preposições ficam separadas, como “sobre” e “até”.",
    },
  ],
};

export const PREPOSITION_FLOWCHARTS: readonly Flowchart[] = [INSEPARABLE_PREPOSITIONS];
