import type { Level } from "@/features/curriculum/model/Curriculum";

export const LEVELS: readonly Level[] = [
  {
    id: "nivel-1",
    order: 1,
    title: "Alfabetização",
    goal: "Aprender a reconhecer, escrever e pronunciar o hebraico.",
  },
  {
    id: "nivel-2",
    order: 2,
    title: "Formação de palavras",
    goal: "Entender o vocabulário, as preposições, os artigos e como as palavras são montadas.",
  },
  {
    id: "nivel-3",
    order: 3,
    title: "Gramática bíblica",
    goal: "Compreender os substantivos, os verbos, as raízes e como as frases são construídas.",
  },
  {
    id: "nivel-4",
    order: 4,
    title: "Leitura e interpretação",
    goal: "Ler passagens da Bíblia e analisar o texto original.",
  },
];
