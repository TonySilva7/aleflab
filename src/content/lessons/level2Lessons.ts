import type { Lesson, LessonBlock } from "@/features/lessons/model/Lesson";
import { VOCABULARY_THEMES } from "../decks/level2Decks";
import { PARTICLE_WORDS } from "../level2/particles";
import { VOCABULARY_WORDS } from "../level2/vocabulary";
import { vocabularyAudio } from "../audio/audioClips";
import { visualOf } from "../level2/visuals";
import { firstMeaning, wordsWithRole, type LocatedWord } from "../passages/words";

// Revisado por uma pessoa (D-071). Written for children from Gesenius' Hebrew Grammar (S-004), the OSHB
// morphology codes and data (S-001) and the lexicon (S-003). Needs human review
// (docs/content-todo.md). Every Hebrew word is taken from the data, never typed.
const times = new Intl.NumberFormat("pt-BR");

function exampleBlock({ word, reference }: LocatedWord, note: string): LessonBlock {
  return { type: "example", hebrew: word.text, translit: word.translit, meaning: `${firstMeaning(word.meaning)} ${note}`.trim(), reference };
}

const mostCommon = [...VOCABULARY_WORDS].sort((a, b) => b.occurrences - a.occurrences)[0];

export const VOCABULARY_LESSON: Lesson = {
  id: "vocabulary-words",
  title: "As palavras mais comuns",
  references: [
    "Open Scriptures Hebrew Bible (quantas vezes cada palavra aparece)",
    "Open Scriptures HebrewLexicon (Strong e Brown-Driver-Briggs)",
    "Gesenius' Hebrew Grammar, §30 e §39 (a forma do verbo no dicionário)",
  ],
  blocks: [
    {
      type: "paragraph",
      text: "Aqui estão 100 palavras que aparecem muitas vezes na Bíblia Hebraica, juntas por assunto. Conhecê-las ajuda a reconhecer o texto quando você ler.",
    },
    {
      type: "paragraph",
      text: `A última coluna mostra quantas vezes a palavra aparece na Bíblia Hebraica toda. A mais comum desta lista é ${mostCommon.hebrew} (${mostCommon.translit}, “${mostCommon.meaning}”), com ${times.format(mostCommon.occurrences)} vezes.`,
    },
    {
      type: "callout",
      kind: "atencao",
      text: "Os verbos estão na forma do dicionário. Nessa forma, o verbo conta o que “ele” fez. Por exemplo, o primeiro verbo da lista de ações quer dizer “ele disse”. Para facilitar, escrevemos o verbo no infinitivo: “dizer”.",
    },
    ...VOCABULARY_THEMES.flatMap((theme): LessonBlock[] => [
      { type: "heading", text: theme },
      {
        type: "table",
        caption: `Palavras: ${theme}`,
        headers: ["Palavra", "Leitura", "Significado", "Aparece (vezes)"],
        rows: VOCABULARY_WORDS.filter((word) => word.theme === theme).map((word) => [word.hebrew, word.translit, word.meaning, times.format(word.occurrences)]),
        icons: VOCABULARY_WORDS.filter((word) => word.theme === theme).map((word) => visualOf(word.id)),
        audio: VOCABULARY_WORDS.filter((word) => word.theme === theme).map((word) => vocabularyAudio(word.id)),
      },
    ]),
  ],
};

export const ARTICLE_LESSON: Lesson = {
  id: "article",
  title: "O artigo",
  references: ["Gesenius' Hebrew Grammar, §35 (o artigo)", "OSHB, códigos de morfologia (artigo escondido)", "Gênesis 1 (exemplos)"],
  blocks: [
    {
      type: "paragraph",
      text: "O artigo é a palavrinha que quer dizer “o”, “a”, “os” ou “as”. No hebraico ele nunca aparece sozinho: ele sempre fica grudado na palavra que ele define.",
    },
    {
      type: "paragraph",
      text: "Quase sempre o artigo tem a forma ha, e a primeira letra da palavra seguinte ganha um dagesh forte, como se fosse dobrada. Veja nos exemplos de Gênesis:",
    },
    ...wordsWithRole("artigo").filter(({ word }) => word.meaning).slice(0, 4).map((located) => exampleBlock(located, "(com o artigo)")),
    {
      type: "callout",
      kind: "excecao",
      text: "As letras guturais e o resh não aceitam o dagesh forte. Então o artigo não dobra a letra: em vez disso, a vogal dele se alonga e vira um kamatz, como em “a terra”.",
    },
    {
      type: "callout",
      kind: "dica",
      text: "Às vezes o artigo fica escondido. Uma preposição pode vir com a vogal do artigo, e o artigo aparece só nessa vogal, sem letra própria. Os estudiosos marcam isso no texto.",
    },
  ],
};

export const OBJECT_MARKER_LESSON: Lesson = {
  id: "object-marker",
  title: "O marcador de objeto direto",
  references: ["Gesenius' Hebrew Grammar, §117", "Open Scriptures HebrewLexicon (Strong H853)", "Gênesis 1 (exemplos)"],
  blocks: [
    {
      type: "paragraph",
      text: "Em muitas frases há uma palavra que diz quem ou o que recebe a ação do verbo. Ela se chama objeto direto. Em “Deus criou o céu”, “o céu” é o objeto direto.",
    },
    {
      type: "paragraph",
      text: "No hebraico, o objeto direto costuma ser anunciado por uma palavrinha que vem antes dele. Ela não tem tradução em português: serve só para apontar o objeto.",
    },
    {
      type: "table",
      caption: "O marcador",
      headers: ["Palavra", "Leitura", "Para que serve"],
      rows: PARTICLE_WORDS.filter((word) => word.kind === "objeto-direto").map((word) => [word.hebrew, word.translit, word.meaning]),
    },
    ...wordsWithRole("objeto-direto").filter(({ word, next }) => next?.meaning && word.parts.length <= 2).slice(0, 3).map(
      ({ word, next, reference }): LessonBlock => ({
        type: "example",
        hebrew: `${word.text} ${next?.text ?? ""}`.trim(),
        translit: `${word.translit} ${next?.translit ?? ""}`.trim(),
        meaning: `${firstMeaning(next?.meaning)} (o marcador não se traduz)`,
        reference,
      }),
    ),
    {
      type: "callout",
      kind: "atencao",
      text: "O marcador não é obrigatório. Ele costuma aparecer quando o objeto é bem determinado: um nome próprio ou uma palavra com artigo, por exemplo.",
    },
  ],
};

export const LEVEL2_LESSONS_A: readonly Lesson[] = [VOCABULARY_LESSON, ARTICLE_LESSON, OBJECT_MARKER_LESSON];
