import { describePart, ROLE_LABELS, roleOf } from "@/features/hebrew/model/morphology";
import type { Lesson, LessonBlock } from "@/features/lessons/model/Lesson";
import { HIGHLIGHTS } from "@/features/reading/model/highlights";
import { PASSAGE_WORDS } from "../passages/words";

// TODO(conteúdo): draft (docs/content-todo.md). The reading layers and the highlights are
// calculated from the OSHB analysis (S-001); the explanations repeat the lessons of Levels 1 to 3.
const example = PASSAGE_WORDS.find(({ word }) => word.parts.length === 2 && word.meaning)?.word;

export const READING_LESSON: Lesson = {
  id: "reading",
  title: "Como ler com camadas",
  references: ["Open Scriptures Hebrew Bible (texto e análise)", "Gesenius' Hebrew Grammar, §6, §12 a §14 e §16 (os destaques)"],
  blocks: [
    {
      type: "paragraph",
      text: "Ler hebraico é como montar um quebra-cabeça: dá para ir acrescentando ajudas, uma de cada vez. Primeiro tente ler o texto sozinho. Depois confira com a ajuda.",
    },
    {
      type: "list",
      items: [
        "Ler sem ajuda: você vê só o texto em hebraico.",
        "Vogais: você pode esconder os sinais de vogal e ficar só com as consoantes, para treinar.",
        "Transliteração: mostra como a palavra se lê, com letras do português.",
        "Significado: mostra o que cada palavra quer dizer.",
        "Destaques: mostra o que vale a pena notar em cada palavra, com um sublinhado e um nome.",
        "Tradução: mostra o versículo inteiro em português, quando houver.",
      ],
    },
    { type: "heading", text: "Os destaques" },
    { type: "list", items: HIGHLIGHTS.map((highlight) => `${highlight.label}: ${highlight.hint}`) },
    {
      type: "callout",
      kind: "dica",
      text: "Toque numa palavra, depois de conferir, para ver as partes dela, a forma do dicionário e o que observar.",
    },
  ],
};

const parts = example?.parts ?? [];

export const ANALYSIS_LESSON: Lesson = {
  id: "analysis",
  title: "Como analisar uma palavra",
  references: ["Open Scriptures Hebrew Bible (códigos de morfologia)", "Open Scriptures HebrewLexicon (forma do dicionário)"],
  blocks: [
    {
      type: "paragraph",
      text: "Analisar uma palavra é separá-la em partes e dizer o que cada parte é. Uma palavra hebraica pode ter um prefixo grudado (uma conjunção, uma preposição ou o artigo), a palavra principal e, às vezes, um sufixo.",
    },
    ...(example
      ? ([
          { type: "example", hebrew: example.text, translit: example.translit, meaning: example.meaning ?? "", reference: "Gênesis 1:1" },
          {
            type: "table",
            caption: "As partes desta palavra",
            headers: ["Parte", "Leitura", "Classe", "Detalhe"],
            rows: parts.map((part) => [part.text, part.translit, ROLE_LABELS[roleOf(part)], describePart(part)]),
          },
        ] as const)
      : []),
    {
      type: "paragraph",
      text: "Para um verbo, também se olha a forma do dicionário e a raiz, as três consoantes que guardam a ideia. Para um substantivo, vê-se o gênero, o número e o estado.",
    },
  ] satisfies LessonBlock[],
};

export const LEVEL4_LESSONS: readonly Lesson[] = [READING_LESSON, ANALYSIS_LESSON];
