import type { Lesson, LessonBlock } from "@/features/lessons/model/Lesson";
import { nounAgreement } from "@/features/hebrew/model/morphology";
import { passageWordAudio } from "../audio/audioClips";
import { AGREEMENT_NOUNS } from "../decks/level2Decks";
import { PARTICLE_WORDS } from "../level2/particles";
import { prefixesWithRole } from "../level2/prefixes";
import { firstMeaning, mainPart, partWithRole, PASSAGE_WORDS, type LocatedWord } from "../passages/words";

// Revisado por uma pessoa (D-071). Written for children from Gesenius' Hebrew Grammar (S-004), the OSHB
// data (S-001) and the lexicon (S-003). Needs human review (docs/content-todo.md).
const cp = (...codes: readonly number[]): string => String.fromCodePoint(...codes);
const CIRCLE = cp(0x25cc);

const withPrefixOf = (role: "preposicao" | "conjuncao", count: number): readonly LocatedWord[] =>
  PASSAGE_WORDS.filter(({ word }) => word.meaning && word.parts.length > 1 && partWithRole(word, role)).slice(0, count);

const example = ({ word, reference }: LocatedWord): LessonBlock => ({
  type: "example",
  hebrew: word.text,
  translit: word.parts.map((part) => part.translit).join(" + "),
  meaning: firstMeaning(word.meaning) ?? "",
  reference,
});

const prefixTable = (role: "preposicao" | "conjuncao"): LessonBlock => ({
  type: "table",
  caption: "As que se grudam na palavra",
  headers: ["Prefixo", "Leitura", "Quer dizer"],
  rows: prefixesWithRole(role).map((prefix) => [prefix.hebrew, prefix.translit, prefix.meaning]),
});

const particleTable = (kind: "preposicao" | "conjuncao", caption: string): LessonBlock => ({
  type: "table",
  caption,
  headers: ["Palavra", "Leitura", "Quer dizer"],
  rows: PARTICLE_WORDS.filter((word) => word.kind === kind).map((word) => [word.hebrew, word.translit, word.meaning]),
});

/** The rows of the table of nouns and their form, each with the recording of its word, if there is one. */
const AGREEMENT_ROWS = AGREEMENT_NOUNS.flatMap(({ word }) => {
  const main = mainPart(word);
  const agreement = main && nounAgreement(main);
  return agreement
    ? [{ row: [word.text, word.translit, firstMeaning(word.meaning) ?? "", `${agreement.gender}, ${agreement.number}`], audio: passageWordAudio(word.translit) }]
    : [];
});

export const PREPOSITIONS_LESSON: Lesson = {
  id: "prepositions",
  title: "As preposições",
  references: ["Gesenius' Hebrew Grammar, §101 e §102", "Open Scriptures HebrewLexicon (Strong)", "Gênesis 1 (exemplos)"],
  blocks: [
    {
      type: "paragraph",
      text: "Preposições são palavrinhas que mostram lugar, direção ou ligação, como “em”, “para” e “de”. No hebraico, algumas delas se grudam no começo da palavra e não têm vida própria.",
    },
    prefixTable("preposicao"),
    ...withPrefixOf("preposicao", 3).map(example),
    { type: "heading", text: "As que ficam separadas" },
    particleTable("preposicao", "Preposições separadas"),
    {
      type: "callout",
      kind: "dica",
      text: "Algumas preposições curtas se ligam à palavra seguinte por um maqef, o tracinho que parece um hífen. Veja em Gênesis 1:15: sobre a terra.",
    },
  ],
};

export const CONJUNCTIONS_LESSON: Lesson = {
  id: "conjunctions",
  title: "As conjunções",
  references: ["Gesenius' Hebrew Grammar, §104 e §111", "Open Scriptures HebrewLexicon (Strong)", "Gênesis 1 (exemplos)"],
  blocks: [
    {
      type: "paragraph",
      text: "Conjunções ligam palavras e frases. A mais comum é a letrinha vav, que quer dizer “e”. Ela também se gruda no começo da palavra.",
    },
    prefixTable("conjuncao"),
    ...withPrefixOf("conjuncao", 3).map(example),
    {
      type: "callout",
      kind: "atencao",
      text: "O vav muda um pouquinho de forma, conforme a palavra que vem depois dele. Você vai vê-lo escrito de maneiras diferentes nos versículos.",
    },
    {
      type: "callout",
      kind: "dica",
      text: "Com um verbo, o vav costuma contar o que aconteceu em seguida. É assim que as histórias da Bíblia se encadeiam: “e disse Deus... e houve luz”.",
    },
    { type: "heading", text: "As conjunções separadas" },
    particleTable("conjuncao", "Conjunções separadas"),
  ],
};

const endings: LessonBlock = {
  type: "table",
  caption: "Finais que costumam dar uma pista",
  headers: ["Final", "Costuma indicar"],
  rows: [
    [cp(0x25cc, 0x05b8, 0x05d4), "feminino, no singular"],
    [`${CIRCLE}${cp(0x05b4, 0x05d9, 0x05dd)}`, "masculino, no plural"],
    [`${CIRCLE}${cp(0x05d5, 0x05b9, 0x05ea)}`, "feminino, no plural"],
  ],
};

const surprises = PASSAGE_WORDS.filter(({ word }) => {
  const main = mainPart(word);
  const agreement = main && nounAgreement(main);
  return agreement?.gender === "feminino" && agreement.number === "plural" && word.meaning;
}).slice(0, 1);

export const GENDER_NUMBER_LESSON: Lesson = {
  id: "gender-number",
  title: "Gênero e número",
  references: ["Gesenius' Hebrew Grammar, §80 e §87", "OSHB, análise do texto de Gênesis 1"],
  blocks: [
    {
      type: "paragraph",
      text: "No hebraico, todo substantivo é masculino ou feminino. Não existe “neutro”: até as coisas são de um gênero ou do outro. E ele tem número: singular (um) ou plural (vários).",
    },
    endings,
    {
      type: "callout",
      kind: "atencao",
      text: "Os finais são só uma pista, e nem sempre acertam. Olhe nas palavras de Gênesis abaixo: algumas terminam como se fossem de um gênero, mas são do outro.",
    },
    ...surprises.map(example),
    {
      type: "table",
      caption: "Palavras de Gênesis e a sua forma",
      headers: ["Palavra", "Leitura", "Quer dizer", "Forma"],
      rows: AGREEMENT_ROWS.map(({ row }) => row),
      audio: AGREEMENT_ROWS.map(({ audio }) => audio),
    },
  ],
};

export const LEVEL2_LESSONS_B: readonly Lesson[] = [PREPOSITIONS_LESSON, CONJUNCTIONS_LESSON, GENDER_NUMBER_LESSON];
