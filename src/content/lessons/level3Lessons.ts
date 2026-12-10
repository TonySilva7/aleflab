import { nounState } from "@/features/hebrew/model/morphology";
import type { Lesson, LessonBlock } from "@/features/lessons/model/Lesson";
import { CONSTRUCT_CHAINS, ROOT_FAMILIES, STATE_NOUNS, VERB_EXAMPLES, VERBAL_CLAUSES } from "../level3/analysis";
import { passageWordAudio, verbAudio } from "../audio/audioClips";
import { firstMeaning, mainPart } from "../passages/words";

// Revisado por uma pessoa (D-071). Written for children from Gesenius' Hebrew Grammar (S-004), the OSHB
// morphology and data (S-001) and the lexicon (S-003). Every statement of grammar repeats a
// sentence of the cited sections; every Hebrew word comes from the data. Needs human review
// (docs/content-todo.md).
const spaced = (root: string) => Array.from(root).join(" ");

/** The rows of the table of nouns and their states, each with the recording of its word, if there is one. */
const STATE_NOUN_ROWS = STATE_NOUNS.slice(0, 14).flatMap(({ word }) => {
  const main = mainPart(word);
  const state = main && nounState(main);
  return state ? [{ row: [word.text, word.translit, firstMeaning(word.meaning) ?? "", state], audio: passageWordAudio(word.translit) }] : [];
});

export const NOUNS_LESSON: Lesson = {
  id: "nouns",
  title: "Substantivos: absoluto e construto",
  references: ["Gesenius' Hebrew Grammar, §89 e §128", "OSHB, análise de Gênesis 1 (o estado de cada substantivo)"],
  blocks: [
    {
      type: "paragraph",
      text: "Substantivo é a palavra que dá nome a pessoas, lugares, coisas e ideias. Você já viu que ele tem gênero e número. Agora vamos conhecer o estado.",
    },
    {
      type: "paragraph",
      text: "Quando um substantivo está sozinho, ele está no estado absoluto. Quando ele vem logo antes de outro substantivo, do qual depende, ele muda um pouco e fica no estado construto. Em português, usamos o “de”: “as palavras do povo”.",
    },
    ...CONSTRUCT_CHAINS.slice(0, 3).map(
      ({ first, second, reference }): LessonBlock => ({
        type: "example",
        hebrew: `${first.text} ${second.text}`,
        translit: `${first.translit} ${second.translit}`,
        meaning: `${firstMeaning(first.meaning)} + ${firstMeaning(second.meaning)}`,
        reference,
      }),
    ),
    {
      type: "callout",
      kind: "dica",
      text: "Só o primeiro substantivo da ligação muda de forma. O segundo fica como está.",
    },
    {
      type: "callout",
      kind: "atencao",
      text: "O hebraico não tem uma palavrinha para o “de”. A ligação aparece na própria forma do primeiro substantivo.",
    },
    {
      type: "table",
      caption: "Substantivos de Gênesis e o estado de cada um",
      headers: ["Palavra", "Leitura", "Quer dizer", "Estado"],
      rows: STATE_NOUN_ROWS.map(({ row }) => row),
      audio: STATE_NOUN_ROWS.map(({ audio }) => audio),
    },
  ],
};

export const VERBS_LESSON: Lesson = {
  id: "verbs",
  title: "Os verbos",
  references: ["Gesenius' Hebrew Grammar, §30, §39, §40 e §111", "OSHB, códigos de morfologia dos verbos"],
  blocks: [
    {
      type: "paragraph",
      text: "Verbo é a palavra de ação ou de estado. O verbo hebraico tem só duas formas de tempo, o perfeito e o imperfeito. Além delas, há o imperativo (a ordem), dois infinitivos e o particípio.",
    },
    {
      type: "callout",
      kind: "atencao",
      text: "O hebraico não tem passado e futuro como o português. As duas formas servem para falar de tempo, e o sentido depende da frase em que o verbo está.",
    },
    {
      type: "paragraph",
      text: "Cada verbo pode ser usado em famílias, que os estudiosos chamam de stems. A mais simples é o Qal, a forma básica. As outras, como Niphal, Piel e Hiphil, derivam dela.",
    },
    {
      type: "callout",
      kind: "dica",
      text: "O vav antes de um verbo no imperfeito (o “imperfeito sequencial”) costuma contar o que aconteceu em seguida. É assim que as histórias da Bíblia se encadeiam.",
    },
    {
      type: "table",
      caption: "Verbos de Gênesis, a família e a forma de cada um",
      headers: ["Palavra", "Leitura", "Quer dizer", "Família", "Forma"],
      rows: VERB_EXAMPLES.map(({ located: { word }, verb }) => [word.text, word.translit, firstMeaning(word.meaning) ?? "", verb.stem, verb.form]),
      audio: VERB_EXAMPLES.map(({ located: { word } }) => verbAudio(word.translit)),
    },
  ],
};

export const ROOTS_LESSON: Lesson = {
  id: "roots",
  title: "As raízes",
  references: ["Gesenius' Hebrew Grammar, §30 e §39", "Open Scriptures HebrewLexicon (forma do dicionário)", "OSHB, Gênesis 1"],
  blocks: [
    {
      type: "paragraph",
      text: "A maioria das palavras do hebraico nasce de uma raiz com três consoantes. A raiz guarda a ideia principal da palavra. As vogais e as outras letras que se juntam mudam o jeito de usar a palavra.",
    },
    {
      type: "callout",
      kind: "dica",
      text: "Para achar a raiz de um verbo, olhe a forma do dicionário (a que conta o que “ele” fez) e fique só com as três consoantes.",
    },
    {
      type: "table",
      caption: "Raízes e as palavras de Gênesis que nascem delas",
      headers: ["Raiz", "Ideia", "Palavras de Gênesis"],
      rows: ROOT_FAMILIES.map((family) => [spaced(family.root), family.meaning, family.forms.map((form) => form.text).join(", ")]),
    },
    {
      type: "callout",
      kind: "atencao",
      text: "Uma mesma raiz aparece em palavras bem diferentes na aparência. Os verbos “ser” e “criar” da tabela mostram isso: o vav, as vogais e os finais mudam, mas as três consoantes da raiz continuam lá.",
    },
  ],
};

export const SYNTAX_LESSON: Lesson = {
  id: "syntax",
  title: "Como as frases se montam",
  references: ["Gesenius' Hebrew Grammar, §111, §140, §141 e §142", "OSHB, Gênesis 1"],
  blocks: [
    {
      type: "paragraph",
      text: "Sintaxe é o jeito de juntar palavras para formar frases. Há dois tipos principais de frase.",
    },
    {
      type: "heading",
      text: "A frase verbal",
    },
    {
      type: "paragraph",
      text: "Na frase verbal, o sujeito é um substantivo e o predicado é um verbo conjugado. Nela, a ação é o mais importante, então o verbo costuma vir primeiro: “e disse Deus”.",
    },
    ...VERBAL_CLAUSES.slice(0, 4).map(
      ({ verb, subject, reference }): LessonBlock => ({
        type: "example",
        hebrew: `${verb.text} ${subject.text}`,
        translit: `${verb.translit} ${subject.translit}`,
        meaning: `verbo (${firstMeaning(verb.meaning)}) + ${firstMeaning(subject.meaning)}`,
        reference,
      }),
    ),
    { type: "heading", text: "A frase nominal" },
    {
      type: "paragraph",
      text: "Na frase nominal, o sujeito e o predicado são substantivos ou palavras parecidas, e não há verbo. Por exemplo: “o Senhor é o nosso rei”.",
    },
    { type: "heading", text: "Contando uma história" },
    {
      type: "paragraph",
      text: "Quando a Bíblia conta o que aconteceu, o vav antes do verbo liga cada ação à anterior: uma coisa acontece, e depois outra, e depois outra.",
    },
  ],
};

export const LEVEL3_LESSONS: readonly Lesson[] = [NOUNS_LESSON, VERBS_LESSON, ROOTS_LESSON, SYNTAX_LESSON];
