import type { Flowchart } from "@/features/flowcharts/model/Flowchart";
import { LETTERS } from "../level1/alphabet";

// TODO(conteúdo): draft (docs/content-todo.md). The steps follow the rules of spec sections 6.1
// and 6.2, which agree with Gesenius §26 (syllables) and §22 (gutturals). Letters come from the
// Level 1 data, never typed.
const letter = (id: string): string => LETTERS.find((candidate) => candidate.id === id)?.letter ?? "";
const gutturals = ["alef", "he", "chet", "ayin"].map(letter).join(" ");

export const SYLLABLE_DIVISION: Flowchart = {
  id: "syllable-division",
  title: "Como dividir uma palavra em sílabas",
  description: "Siga os passos para achar onde cada sílaba termina.",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Escolha a palavra que você quer dividir.", next: "count" },
    { id: "count", kind: "action", text: "Conte as vogais. O número de vogais é o número de sílabas. O shevá e os hatefs não contam como vogal.", next: "end-of-word" },
    { id: "end-of-word", kind: "action", text: "Comece pelo fim da palavra: a última consoante fecha a última sílaba.", next: "go-back" },
    { id: "go-back", kind: "action", text: "Volte até a consoante que abre essa sílaba. Toda sílaba começa com uma consoante.", next: "own-vowel" },
    { id: "own-vowel", kind: "question", text: "A consoante que vem antes tem uma vogal própria?", yes: "new-syllable", no: "same-syllable" },
    { id: "new-syllable", kind: "action", text: "Ela abre uma sílaba nova. Marque o corte antes dela.", next: "at-start" },
    { id: "same-syllable", kind: "action", text: "Ela fecha a sílaba anterior e fica na mesma sílaba.", next: "at-start" },
    { id: "at-start", kind: "question", text: "Você chegou ao começo da palavra?", yes: "classify", no: "go-back" },
    { id: "classify", kind: "question", text: "A sílaba termina em vogal?", yes: "open", no: "closed" },
    { id: "open", kind: "end", text: "É uma sílaba aberta: consoante + vogal." },
    { id: "closed", kind: "end", text: "É uma sílaba fechada: consoante + vogal + consoante." },
  ],
};

export const SHEVA_SILENT_OR_VOCAL: Flowchart = {
  id: "sheva-silent-or-vocal",
  title: "O shevá é mudo ou vocal?",
  description: "Esta é uma regra simples para começar. Ela não cobre todos os casos.",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Ache o shevá na palavra.", next: "at-start" },
    { id: "at-start", kind: "question", text: "O shevá está no começo da palavra?", yes: "vocal", no: "silent" },
    { id: "vocal", kind: "end", text: "É um shevá vocal: pronuncia-se, com um som curto de vogal. A sílaba é aberta." },
    { id: "silent", kind: "end", text: "É um shevá mudo: não se pronuncia. Ele marca o fim da sílaba." },
  ],
};

export const GUTTURAL_RULES: Flowchart = {
  id: "guttural-rules",
  title: "Há uma gutural? O que muda?",
  description: "As três regras especiais das guturais.",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Olhe a consoante da palavra.", next: "is-guttural" },
    { id: "is-guttural", kind: "question", text: `A letra é uma gutural (${gutturals})?`, yes: "rule-dagesh", no: "none" },
    { id: "rule-dagesh", kind: "action", text: "Regra 1: a gutural rejeita o dagesh forte. Para compensar, a vogal antes dela se alonga.", next: "rule-a" },
    { id: "rule-a", kind: "action", text: "Regra 2: a gutural prefere as vogais da família do A (patach e kamatz). É uma tendência, não uma lei.", next: "rule-sheva" },
    { id: "rule-sheva", kind: "action", text: "Regra 3: a gutural nunca leva shevá simples. Ela leva um shevá composto, o hatef.", next: "done" },
    { id: "done", kind: "end", text: "Dica: se você vê um hatef, a letra é uma gutural." },
    { id: "none", kind: "end", text: "Estas regras especiais não se aplicam a ela." },
  ],
};

export const FURTIVE_PATACH: Flowchart = {
  id: "furtive-patach",
  title: "Como ler uma gutural no fim (patach furtivo)",
  description: "Quando o patach é lido antes da consoante.",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Olhe a última letra da palavra.", next: "is-last" },
    { id: "is-last", kind: "question", text: `A última letra é ${letter("chet")} (chet) ou ${letter("ayin")} (ayin), ou um ${letter("he")} (he) com mapik?`, yes: "has-patach", no: "normal" },
    { id: "has-patach", kind: "question", text: "Há um patach embaixo dela?", yes: "furtive", no: "normal" },
    { id: "furtive", kind: "end", text: "É um patach furtivo: leia o patach antes da consoante. Por exemplo, ru-ach, e não ru-ha." },
    { id: "normal", kind: "end", text: "Leia as letras na ordem normal: primeiro a consoante, depois a vogal." },
  ],
};

const begadkefat = ["bet", "gimel", "dalet", "kaf", "pe", "tav"].map(letter).join(" ");

export const DAGESH_KIND: Flowchart = {
  id: "dagesh-kind",
  title: "Que dagesh é este?",
  description: "Uma regra simples para começar. Ela não cobre todos os casos.",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Ache o ponto dentro da letra.", next: "is-bgdkpt" },
    { id: "is-bgdkpt", kind: "question", text: `A letra é uma destas seis: ${begadkefat} (bet, gimel, dalet, kaf, pe, tav)?`, yes: "vowel-before", no: "forte-other" },
    { id: "vowel-before", kind: "question", text: "A letra de antes, na mesma palavra, tem uma vogal?", yes: "forte-vowel", no: "first-letter" },
    { id: "first-letter", kind: "question", text: "A letra do ponto é a primeira da palavra?", yes: "word-before", no: "leve-sheva" },
    { id: "word-before", kind: "question", text: "A palavra de antes termina numa consoante sem vogal, ou esta palavra abre o texto?", yes: "leve-start", no: "unsure" },
    { id: "forte-other", kind: "end", text: "É dagesh forte. Nas outras letras, o ponto só pode ser forte: a letra é dobrada e a sílaba se divide nela." },
    { id: "forte-vowel", kind: "end", text: "É dagesh forte. Um ponto depois de uma vogal dobra a letra e divide a sílaba nela." },
    { id: "leve-sheva", kind: "end", text: "É dagesh leve. Antes da letra há só um shevá parado, e a letra soa dura." },
    { id: "leve-start", kind: "end", text: "É dagesh leve. A letra começa uma sílaba depois de uma consoante sem vogal (ou no começo do texto), e soa dura." },
    { id: "unsure", kind: "end", text: "Aqui o ponto depende de um sinal de pausa na palavra de antes, que este curso não mostra. Não tente adivinhar. Sem ponto, a letra depois de uma vogal é suave." },
  ],
};

export const SYLLABLE_FLOWCHARTS: readonly Flowchart[] = [SYLLABLE_DIVISION, SHEVA_SILENT_OR_VOCAL, GUTTURAL_RULES, FURTIVE_PATACH, DAGESH_KIND];
