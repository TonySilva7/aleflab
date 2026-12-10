import type { Deck } from "@/features/flashcards/model/Card";

// Revisado por uma pessoa (D-071): answers were rewritten in Portuguese from spec sections 6.1 to 6.3 and
// need human review (see docs/content-todo.md). Hebrew is extracted verbatim from the spec.
export const CONCEPTS_DECK: Deck = {
  id: "concepts",
  title: "Conceitos",
  description: "Perguntas e respostas sobre sílabas, shevá, dagesh e guturais.",
  cards: [
    { id: "concepts-syllable-types", deckId: "concepts", kind: "concept", front: "Quais são os dois tipos de sílaba?", back: "Sílaba aberta (consoante + vogal, CV) e sílaba fechada (consoante + vogal + consoante, CVC). Analogia: o sanduíche aberto e o fechado." },
    { id: "concepts-open-or-closed", deckId: "concepts", kind: "concept", front: "Como saber se uma sílaba é aberta ou fechada?", back: "Se termina em vogal, é aberta; se termina em consoante, é fechada." },
    { id: "concepts-not-a-vowel", deckId: "concepts", kind: "concept", front: "O que não conta como vogal na divisão silábica?", back: "O shevá e as semivogais (shevás compostos, os hatefs). Por isso, o número de vogais é igual ao número de sílabas." },
    { id: "concepts-strong-dagesh", deckId: "concepts", kind: "concept", front: "Qual é a função do dagesh forte na divisão silábica?", back: "Dobra a letra e divide a sílaba nela." },
    { id: "concepts-silent-or-vocal-sheva", deckId: "concepts", kind: "concept", front: "Qual é a diferença entre o shevá mudo e o shevá vocal?", back: "O shevá mudo, no meio da palavra, marca o fim da sílaba. O shevá no início da palavra é pronunciado (som vocálico curto) e a sílaba é aberta." },
    { id: "concepts-guttural-rules", deckId: "concepts", kind: "concept", front: "Quais são as três regras das guturais (א ה ח ע)?", back: "1) Rejeitam o dagesh forte, e a vogal se alonga para compensar. 2) Preferem vogais de classe A (patach e kamatz), o que inclui o patach furtivo. 3) Nunca levam shevá simples: levam shevá composto (hatef)." },
    { id: "concepts-furtive-patach", deckId: "concepts", kind: "concept", front: "O que é o patach furtivo e em que letras ocorre?", back: "É um patach lido antes da consoante, quando ח ou ע (e ה com mapik) é a última letra da palavra. Exemplo: רוּחַ (ru-ach, e não \"ru-ha\")." },
    { id: "concepts-mapik", deckId: "concepts", kind: "concept", front: "O que é o mapik?", back: "É o ponto dentro do ה final. Indica que ele é uma consoante pronunciada (aspirada), e não uma letra muda de apoio vocálico (mater lectionis). Exemplo: גָּבֹהַּ (ga-vo-ah)." },
    { id: "concepts-hatef", deckId: "concepts", kind: "concept", front: "Para que serve o hatef (shevá composto)?", back: "A gutural precisa ser pronunciada, então leva hatef em vez de shevá simples: hatef patach (\"a\" curto), hatef segol (\"e\" curto, como em אֱלֹהִים) e hatef kamatz (\"o\" curto). Se há um shevá composto, a letra é uma gutural. O hatef não conta como vogal na divisão." },
    { id: "concepts-final-he-alef", deckId: "concepts", kind: "concept", front: "Qual é a exceção do ה e do א no fim da palavra?", back: "O ה (sem mapik) ou o א no fim da palavra não são pronunciados. A sílaba, apesar de fechada no papel, soa e se comporta como aberta (prefere vogal longa, como o kamatz)." },
    { id: "concepts-maqef", deckId: "concepts", kind: "concept", front: "O que é o maqef?", back: "É o hífen hebraico, que une uma palavra à seguinte. Exemplos: עַל־ (al-) e וַיְהִי־ (vai·hi-)." },
  ],
};
