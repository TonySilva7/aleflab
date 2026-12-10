import { nounAgreement, roleOf } from "@/features/hebrew/model/morphology";
import type { Quiz } from "@/features/quiz/model/Question";
import { AGREEMENT_NOUNS } from "../decks/level2Decks";
import { PARTICLE_WORDS } from "../level2/particles";
import { PREFIXES, prefixesWithRole } from "../level2/prefixes";
import { VOCABULARY_WORDS } from "../level2/vocabulary";
import { visualOf } from "../level2/visuals";
import { firstMeaning, mainPart, partWithRole, wordsWithRole } from "../passages/words";
import { buildChoiceQuiz, type ChoiceItem } from "./choiceQuiz";
import { VOCABULARY_THEMES } from "../decks/level2Decks";

// TODO(conteúdo): draft (docs/content-todo.md). Questions are built from the Level 2 data; the
// wrong options are real answers of the same or of related sets.
const FIVE_PER_THEME = 5;
const times = new Intl.NumberFormat("pt-BR");

const vocabularyItems: readonly ChoiceItem[] = VOCABULARY_THEMES.flatMap((theme) =>
  VOCABULARY_WORDS.filter((word) => word.theme === theme)
    .slice(0, FIVE_PER_THEME)
    .map((word) => ({
      id: word.id,
      prompt: `O que significa esta palavra: ${word.hebrew} (${word.translit})?`,
      answer: word.meaning,
      explanation: `${word.hebrew} (${word.translit}) significa “${word.meaning}”. Ela aparece ${times.format(word.occurrences)} vezes na Bíblia Hebraica.`,
      // The picture would give the answer away, so it only appears after the answer.
      visual: visualOf(word.id) ? { code: visualOf(word.id) as string, show: "feedback" as const } : undefined,
    })),
);

const PICTURE_QUESTIONS = 15;
// "adam" (man; human being) is left out: its picture would also fit "ish" (man) and be unfair.
const AMBIGUOUS_PICTURES = ["H120"];
const pictured = VOCABULARY_WORDS.filter((word) => visualOf(word.id) !== undefined && word.kind !== "verbo" && !AMBIGUOUS_PICTURES.includes(word.id));
// Spread over the list, so that the quiz does not only ask about the first theme.
const picturedStep = Math.max(1, Math.floor(pictured.length / PICTURE_QUESTIONS));
const picturedSample = pictured.filter((_, index) => index % picturedStep === 0).slice(0, PICTURE_QUESTIONS);

export const VOCABULARY_PICTURES_QUIZ: Quiz = buildChoiceQuiz(
  { id: "vocabulary-pictures", title: "Quiz de imagens", description: "Veja a imagem e ache a palavra em hebraico.", idPrefix: "imagens" },
  picturedSample.map((word) => ({
    id: word.id,
    prompt: "Que palavra em hebraico combina com esta imagem?",
    cardPrompt: `Qual é a palavra em hebraico para “${word.meaning}”?`,
    answer: word.hebrew,
    explanation: `${word.hebrew} (${word.translit}) significa “${word.meaning}”.`,
    visual: { code: visualOf(word.id) as string, show: "prompt" as const },
    candidates: pictured.map((candidate) => candidate.hebrew),
  })),
);

export const VOCABULARY_QUIZ: Quiz = buildChoiceQuiz(
  { id: "vocabulary-words", title: "Quiz de vocabulário", description: "Descubra o que significam as palavras mais comuns da Bíblia Hebraica.", idPrefix: "vocabulario" },
  vocabularyItems,
);

const articleWords = wordsWithRole("artigo").flatMap(({ word }) => {
  const article = partWithRole(word, "artigo");
  const base = mainPart(word);
  return article && base && word.meaning ? [{ word, article, base }] : [];
});

export const ARTICLE_QUIZ: Quiz = buildChoiceQuiz(
  { id: "article", title: "Quiz do artigo", description: "Ache o artigo dentro das palavras.", idPrefix: "artigo" },
  articleWords.map(({ word, article, base }) => ({
    id: word.id,
    prompt: `Qual é a parte que faz o papel de artigo em ${word.text}?`,
    answer: article.text,
    explanation: `Em ${word.text}, o artigo é ${article.text}. O resto, ${base.text}, quer dizer “${firstMeaning(word.meaning)}”.`,
  })),
  articleWords.map(({ base }) => base.text),
);

const markerWords = wordsWithRole("objeto-direto").flatMap(({ word, next }) =>
  next?.meaning && !word.parts.some((part) => roleOf(part) === "sufixo") ? [{ word, next }] : [],
);

const markerDefinition = PARTICLE_WORDS.filter((word) => word.kind === "objeto-direto").map((word) => ({
  id: `${word.id}-definicao`,
  prompt: `Para que serve a palavra ${word.hebrew} (${word.translit})?`,
  answer: word.meaning,
  explanation: `${word.hebrew} (${word.translit}) ${word.meaning}.`,
  candidates: PARTICLE_WORDS.filter((other) => other.kind !== "objeto-direto").map((other) => other.meaning),
}));

export const OBJECT_MARKER_QUIZ: Quiz = buildChoiceQuiz(
  { id: "object-marker", title: "Quiz do marcador de objeto direto", description: "Ache a palavra que marca o objeto direto.", idPrefix: "objeto-direto" },
  [...markerDefinition, ...markerWords.map(({ word, next }) => ({
    id: word.id,
    prompt: `Em ${word.text} ${next.text}, qual palavra marca o objeto direto (e não se traduz)?`,
    answer: word.text,
    explanation: `${word.text} é o marcador: ele aponta o objeto direto e não se traduz. A palavra ${next.text} quer dizer “${firstMeaning(next.meaning)}”.`,
    candidates: markerWords.flatMap((other) => [other.word.text, other.next.text]),
  }))],
);

const meaningOf = (hebrew: string, translit: string, meaning: string) => ({
  prompt: `O que quer dizer ${hebrew} (${translit})?`,
  answer: meaning,
  explanation: `${hebrew} (${translit}) quer dizer “${meaning}”.`,
});

const prepositionItems: readonly ChoiceItem[] = [
  ...prefixesWithRole("preposicao").map((prefix) => ({ id: prefix.id, ...meaningOf(prefix.hebrew, prefix.translit, prefix.meaning) })),
  ...PARTICLE_WORDS.filter((word) => word.kind === "preposicao").map((word) => ({ id: word.id, ...meaningOf(word.hebrew, word.translit, word.meaning) })),
];

const conjunctionItems: readonly ChoiceItem[] = [
  ...prefixesWithRole("conjuncao").map((prefix) => ({ id: prefix.id, ...meaningOf(prefix.hebrew, prefix.translit, prefix.meaning) })),
  ...PARTICLE_WORDS.filter((word) => word.kind === "conjuncao").map((word) => ({ id: word.id, ...meaningOf(word.hebrew, word.translit, word.meaning) })),
];

const answersOf = (items: readonly ChoiceItem[]) => items.map((item) => item.answer);
const articleMeaning = PREFIXES.filter((prefix) => prefix.role === "artigo").map((prefix) => prefix.meaning);

export const PREPOSITIONS_QUIZ: Quiz = buildChoiceQuiz(
  { id: "prepositions", title: "Quiz das preposições", description: "Descubra o que quer dizer cada preposição.", idPrefix: "preposicoes" },
  prepositionItems,
  [...answersOf(conjunctionItems), ...articleMeaning],
);

export const CONJUNCTIONS_QUIZ: Quiz = buildChoiceQuiz(
  { id: "conjunctions", title: "Quiz das conjunções", description: "Descubra o que quer dizer cada conjunção.", idPrefix: "conjuncoes" },
  conjunctionItems,
  [...answersOf(prepositionItems), ...articleMeaning],
);

const AGREEMENT_ANSWERS = ["masculino, singular", "masculino, plural", "feminino, singular", "feminino, plural"];

export const GENDER_NUMBER_QUIZ: Quiz = buildChoiceQuiz(
  { id: "gender-number", title: "Quiz de gênero e número", description: "Masculino ou feminino? Singular ou plural?", idPrefix: "genero-numero" },
  AGREEMENT_NOUNS.flatMap(({ word }) => {
    const main = mainPart(word);
    const agreement = main && nounAgreement(main);
    return agreement
      ? [{ id: word.id, prompt: `A palavra ${word.text} (${firstMeaning(word.meaning)}) está em qual forma?`, answer: `${agreement.gender}, ${agreement.number}`, explanation: `${word.text} é ${agreement.gender} e está no ${agreement.number}, segundo a análise do texto.` }]
      : [];
  }),
  AGREEMENT_ANSWERS,
);
