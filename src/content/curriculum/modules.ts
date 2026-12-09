import type { Module } from "@/features/curriculum/model/Curriculum";

// TODO(conteúdo): the summaries below are plain-language descriptions written for the trail and
// need human review (docs/content-todo.md). They contain no Hebrew. Modules without decks or
// quizzes are only announced ("em breve") until their content is written from docs/sources.md.
const COMING_SOON = { status: "rascunho", sourceIds: [], deckIds: [], quizIds: [] } as const;

export const MODULES: readonly Module[] = [
  {
    id: "alfabeto",
    levelId: "nivel-1",
    title: "Alfabeto",
    summary: "Conheça as letras do hebraico: seus nomes, seus sons e como cada uma se escreve.",
    ...COMING_SOON,
  },
  {
    id: "tipos-de-consoantes",
    levelId: "nivel-1",
    title: "Tipos de consoantes",
    summary: "Descubra que as letras formam famílias, como as guturais, e o que cada família tem de especial.",
    ...COMING_SOON,
  },
  {
    id: "vogais",
    levelId: "nivel-1",
    title: "Vogais",
    summary: "Aprenda os sinaizinhos que ficam debaixo e em volta das letras e dão a elas o som das vogais.",
    ...COMING_SOON,
  },
  {
    id: "marcadores",
    levelId: "nivel-1",
    title: "Marcadores",
    summary: "Pontinhos e tracinhos que mudam como a letra é lida, como o dagesh, o mapik e o maqef.",
    ...COMING_SOON,
  },
  {
    id: "silabas-e-guturais",
    levelId: "nivel-1",
    title: "Sílabas e guturais",
    summary: "Aprenda a dividir as palavras em sílabas e a lidar com as letras guturais.",
    status: "rascunho",
    sourceIds: [],
    deckIds: ["vocabulary", "concepts"],
    quizIds: ["lesson"],
  },
  {
    id: "vocabulario",
    levelId: "nivel-2",
    title: "Vocabulário",
    summary: "Palavras da Bíblia Hebraica e o que elas significam, juntas por assunto.",
    ...COMING_SOON,
  },
  {
    id: "artigo",
    levelId: "nivel-2",
    title: "Artigo",
    summary: "A palavrinha que quer dizer \"o\", \"a\", \"os\" ou \"as\" e o que ela faz com a letra seguinte.",
    ...COMING_SOON,
  },
  {
    id: "objeto-direto",
    levelId: "nivel-2",
    title: "Marcador de objeto direto",
    summary: "Uma palavrinha que aponta quem ou o que recebe a ação.",
    ...COMING_SOON,
  },
  {
    id: "preposicoes",
    levelId: "nivel-2",
    title: "Preposições",
    summary: "Palavras pequenas como \"em\", \"para\" e \"de\", que mostram lugar, direção e ligação.",
    ...COMING_SOON,
  },
  {
    id: "conjuncoes",
    levelId: "nivel-2",
    title: "Conjunções",
    summary: "Palavras que ligam outras palavras e frases, como o \"e\".",
    ...COMING_SOON,
  },
  {
    id: "genero-e-numero",
    levelId: "nivel-2",
    title: "Gênero e número",
    summary: "Como as palavras mudam para falar de masculino, feminino, um só ou vários.",
    ...COMING_SOON,
  },
  {
    id: "substantivos",
    levelId: "nivel-3",
    title: "Substantivos",
    summary: "Os nomes de pessoas, lugares e coisas, e como eles se comportam.",
    ...COMING_SOON,
  },
  {
    id: "verbos",
    levelId: "nivel-3",
    title: "Verbos",
    summary: "As palavras de ação e como elas contam quando e de que jeito algo acontece.",
    ...COMING_SOON,
  },
  {
    id: "raizes",
    levelId: "nivel-3",
    title: "Raízes",
    summary: "O pequeno grupo de letras que guarda a ideia principal de uma família de palavras.",
    ...COMING_SOON,
  },
  {
    id: "sintaxe",
    levelId: "nivel-3",
    title: "Construções sintáticas",
    summary: "Como as palavras se juntam para formar frases.",
    ...COMING_SOON,
  },
  {
    id: "leitura-com-camadas",
    levelId: "nivel-4",
    title: "Leitura com camadas",
    summary: "Leia um versículo e vá ligando e desligando ajudas: vogais, transliteração e tradução.",
    ...COMING_SOON,
  },
  {
    id: "analise-palavra-a-palavra",
    levelId: "nivel-4",
    title: "Análise palavra por palavra",
    summary: "Olhe cada palavra do texto original: a raiz, a forma e o papel dela na frase.",
    ...COMING_SOON,
  },
  {
    id: "mais-passagens",
    levelId: "nivel-4",
    title: "Mais passagens",
    summary: "Outros trechos da Bíblia Hebraica para ler e analisar.",
    ...COMING_SOON,
  },
];
