import { ROLE_LABELS, roleOf } from "@/features/hebrew/model/morphology";
import type { Quiz } from "@/features/quiz/model/Question";
import { ANALYZED_WORDS, WORD_CLASSES } from "../decks/level4Decks";
import { firstMeaning, mainPart } from "../passages/words";
import { buildChoiceQuiz } from "./choiceQuiz";

// TODO(conteúdo): draft (docs/content-todo.md). Questions come from the OSHB analysis of the passages.
export const WORD_ROLES_QUIZ: Quiz = buildChoiceQuiz(
  { id: "word-roles", title: "Quiz de análise de palavras", description: "Diga que classe de palavra é a principal de cada palavra.", idPrefix: "analise" },
  ANALYZED_WORDS.flatMap(({ word }) => {
    const main = mainPart(word);
    return main
      ? [{ id: word.id, prompt: `Qual é a classe da palavra principal de ${word.text} (${firstMeaning(word.meaning)})?`, answer: ROLE_LABELS[roleOf(main)], explanation: `A palavra principal de ${word.text} é ${ROLE_LABELS[roleOf(main)]}.`, candidates: WORD_CLASSES }]
      : [];
  }),
);
