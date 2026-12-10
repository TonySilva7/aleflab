import type { Lesson, LessonBlock } from "@/features/lessons/model/Lesson";
import { LETTERS } from "../level1/alphabet";
import { CONSONANT_FAMILIES } from "../level1/families";
import { SPEC_WORDS, GAVOAH } from "../level1/specWords";
import { DAGESH_EXAMPLES, type DageshExampleKind } from "../level1/dageshExamples";
import { MARKERS, VOWEL_SIGNS } from "../level1/signs";

// Revisado por uma pessoa (D-071). Written for children from Gesenius' Hebrew Grammar (S-004) and the Unicode
// character names (S-005). Each paragraph states only what the cited sections say. Needs human
// review (docs/content-todo.md). Hebrew is built from code points or quoted from the spec verses.
const letterOf = (id: string): string => LETTERS.find((letter) => letter.id === id)?.letter ?? "";
const familyLetters = (familyId: string): string =>
  (CONSONANT_FAMILIES.find((family) => family.id === familyId)?.letterIds ?? []).map(letterOf).join(" ");

export const ALPHABET_LESSON: Lesson = {
  id: "alphabet",
  title: "Conhecendo as letras",
  references: ["Gesenius' Hebrew Grammar, §5 (letras, nomes, sons e valores)", "Unicode, nomes dos caracteres hebraicos"],
  blocks: [
    {
      type: "paragraph",
      text: "O alfabeto hebraico tem 22 letras. Todas elas são consoantes: não existem letras só para as vogais, embora algumas, como o vav e o yod, às vezes ajudem a mostrar uma vogal. E o hebraico se lê da direita para a esquerda, ao contrário do português.",
    },
    {
      type: "callout",
      kind: "dica",
      text: "Escrevemos o nome de cada letra com letras do português (alef, bet, gimel...). Esses nomes mudam um pouco de livro para livro. O importante é reconhecer a letra.",
    },
    { type: "heading", text: "As 22 letras" },
    {
      type: "table",
      caption: "As letras, os nomes e como elas soam",
      headers: ["Letra", "Nome", "Como soa"],
      rows: LETTERS.map(({ letter, name, sound }) => [letter, name, sound]),
    },
    { type: "heading", text: "Letras que mudam no fim da palavra" },
    {
      type: "paragraph",
      text: "Cinco letras ganham uma forma especial quando aparecem no fim de uma palavra. Elas se chamam formas finais.",
    },
    {
      type: "table",
      caption: "As cinco formas finais",
      headers: ["Letra", "Forma final", "Nome"],
      rows: LETTERS.flatMap(({ letter, name, finalForm }) => (finalForm ? [[letter, finalForm, name]] : [])),
    },
    {
      type: "paragraph",
      text: "As letras que usamos hoje nas Bíblias impressas se chamam letras quadradas. O hebraico mais antigo era escrito com letras de outro desenho.",
    },
    {
      type: "callout",
      kind: "dica",
      text: `Curiosidade: cada letra também vale um número. O ${letterOf("alef")} (alef) vale 1, o ${letterOf("bet")} (bet) vale 2 e o ${letterOf("gimel")} (gimel) vale 3.`,
    },
  ],
};

export const CONSONANTS_LESSON: Lesson = {
  id: "consonants",
  title: "As famílias de consoantes",
  references: ["Gesenius' Hebrew Grammar, §6, §12 e §13", "Gênesis 1:14 (exemplos)"],
  blocks: [
    {
      type: "paragraph",
      text: "As consoantes do hebraico formam famílias: grupos de letras que se parecem no jeito de soar ou de se comportar.",
    },
    { type: "heading", text: "Guturais: letras da garganta" },
    {
      type: "paragraph",
      text: `As guturais são ${familyLetters("guturais")}. O alef é a mais leve: quase só uma pausa. O he soa como um h soprado. O ayin é mais forte, e o chet é o mais forte de todos, feito no fundo da garganta. O resh (${letterOf("resh")}) às vezes se comporta como uma gutural.`,
    },
    {
      type: "callout",
      kind: "atencao",
      text: "As guturais têm regras especiais de vogais e de sílabas. Você vai ver isso no módulo Sílabas e guturais.",
    },
    { type: "heading", text: "Sibilantes: letras do “s” e do “ch”" },
    {
      type: "paragraph",
      text: `O hebraico tem muitos sons de “s”. As sibilantes são ${familyLetters("sibilantes")}. O shin tem dois sons: com o ponto no alto à direita soa “sh”, e com o ponto no alto à esquerda soa “s”. Antigamente era uma só letra, e o ponto passou a mostrar qual dos dois sons usar.`,
    },
    { type: "heading", text: "Begadkefat: seis letras com dois sons" },
    {
      type: "paragraph",
      text: `São seis letras: ${familyLetters("begadkefat")}. O nome begadkefat junta os sons delas: b, g, d, k, p, t. Cada uma tem um som duro, quando leva um pontinho dentro (o dagesh), e um som mais suave, quando não leva.`,
    },
    {
      type: "paragraph",
      text: "Veja o mesmo bet em duas palavras do versículo de Gênesis 1:14. Na primeira ele leva o pontinho. Na segunda, a palavrinha “e” vem antes, e o bet fica sem o pontinho, soando como v.",
    },
    { type: "example", hebrew: SPEC_WORDS.ben, translit: "ben", meaning: "entre", reference: "Gênesis 1:14" },
    { type: "example", hebrew: SPEC_WORDS.uven, translit: "u·ven", meaning: "e entre", reference: "Gênesis 1:14" },
    {
      type: "table",
      caption: "As três famílias",
      headers: ["Família", "Letras", "Em uma frase"],
      rows: CONSONANT_FAMILIES.map((family) => [family.title, family.letterIds.map(letterOf).join(" "), family.summary]),
    },
  ],
};

export const VOWELS_LESSON: Lesson = {
  id: "vowels",
  title: "Vogais: os sinaizinhos do som",
  references: ["Gesenius' Hebrew Grammar, §8 e §10 (sinais das vogais e meias-vogais)", "Gesenius' Hebrew Grammar, §26 (sílabas)"],
  blocks: [
    {
      type: "paragraph",
      text: "No hebraico, as vogais não são letras. São sinaizinhos colocados debaixo, dentro ou ao lado da consoante. Eles dizem como a letra deve ser lida.",
    },
    {
      type: "callout",
      kind: "dica",
      text: "Uma sílaba normalmente começa com uma consoante e tem uma vogal. Por isso, contar as vogais de uma palavra é o mesmo que contar as sílabas.",
    },
    {
      type: "paragraph",
      text: "Os sons de vogal se agrupam em famílias: a do A, a do E e do I, e a do O e do U. Há ainda as meias-vogais, que são vogais bem curtinhas.",
    },
    {
      type: "table",
      caption: "Os sinais das vogais",
      headers: ["Sinal", "Nome", "Família", "Como soa"],
      rows: VOWEL_SIGNS.map(({ sign, name, family, sound }) => [sign, name, family, sound]),
    },
    {
      type: "callout",
      kind: "atencao",
      text: "O shevá e os hatefs são meias-vogais. Eles não contam como vogal quando você conta as sílabas de uma palavra.",
    },
    {
      type: "callout",
      kind: "dica",
      text: "Os nomes das vogais aparecem escritos de formas diferentes em livros diferentes (kamatz ou qamets, patach ou pathach). É a mesma coisa.",
    },
  ],
};

const SHORT_REFERENCE = (reference: string): string => reference.replace("Gênesis", "Gn");

/** A table of the examples of one kind, with the word before each one when it decides the answer. */
function dageshTable(kind: DageshExampleKind, caption: string): LessonBlock {
  return {
    type: "table",
    caption,
    headers: ["Palavra de antes", "Palavra", "Por quê"],
    rows: DAGESH_EXAMPLES.filter((example) => example.kind === kind).map((example) => [
      example.previous?.text ?? "—",
      example.word.text,
      `${example.why} (${SHORT_REFERENCE(example.reference)})`,
    ]),
  };
}

export const MARKERS_LESSON: Lesson = {
  id: "markers",
  title: "Marcadores: pontinhos e tracinhos",
  references: ["Gesenius' Hebrew Grammar, §6, §12, §13, §14, §16, §20 e §21", "Gênesis 1:1-5, 1:14-15 e 1:26-27 (exemplos, texto do Open Scriptures Hebrew Bible)"],
  blocks: [
    {
      type: "paragraph",
      text: "Além das letras e das vogais, o texto hebraico tem outros sinais pequenos. Eles mudam a forma de ler a letra ou ligam palavras.",
    },
    { type: "heading", text: "Dagesh: o pontinho dentro da letra" },
    {
      type: "paragraph",
      text: "O dagesh é um ponto no meio de uma consoante. O ponto é sempre igual, mas existem dois dageshes diferentes: o forte e o leve. O ponto sozinho não diz qual é. Para saber, é preciso olhar as letras e as palavras ao redor dele.",
    },
    {
      type: "list",
      items: [
        "Dagesh forte: a letra é lida como se fosse dobrada, e a sílaba se divide ali. Pode aparecer em quase qualquer letra e sempre vem depois de uma vogal.",
        "Dagesh leve: só aparece nas seis letras bet, gimel, dalet, kaf, pe e tav, e mostra o som duro. Nunca vem depois de uma vogal.",
        "Sem dagesh: depois de uma vogal, essas seis letras ficam sem ponto e soam suaves. Por exemplo, o bet soa como v.",
      ],
    },
    { type: "heading", text: "Como descobrir qual é: olhe os vizinhos" },
    {
      type: "list",
      items: [
        "1. Veja a letra do ponto. Se ela não for bet, gimel, dalet, kaf, pe ou tav, o ponto é dagesh forte.",
        "2. Se for uma das seis, olhe a letra de antes, na mesma palavra. Se ela tem uma vogal, o ponto é dagesh forte.",
        "3. Se a letra de antes tem só um shevá parado (sem vogal), o ponto é dagesh leve.",
        "4. Se a letra é a primeira da palavra, não há letra de antes. Olhe, então, a palavra de antes: se ela termina numa consoante sem vogal, ou se a letra abre o texto, o ponto é dagesh leve.",
        "5. Se a palavra de antes termina numa vogal e as duas palavras se leem juntas, a letra costuma ficar sem ponto e suave. Quando há um ponto mesmo assim, ele depende de um sinal de pausa na palavra de antes, que este curso não mostra. Nesse caso, não tente adivinhar.",
      ],
    },
    {
      type: "callout",
      kind: "atencao",
      text: "Não confunda: um vav com um ponto no meio e sem vogal é o shureq, que se lê u. E um ponto dentro do he no fim da palavra é o mapik, explicado mais abaixo. Nenhum dos dois é dagesh.",
    },
    {
      type: "callout",
      kind: "excecao",
      text: "Há poucas exceções. Às vezes uma das seis letras leva dagesh mesmo depois de uma vogal, só para não juntar sons suaves demais (Gesenius, §21). Essas exceções não entram nas regras acima.",
    },
    { type: "heading", text: "Exemplos com as palavras ao lado" },
    dageshTable("forte", "Dagesh forte"),
    dageshTable("leve", "Dagesh leve"),
    dageshTable("suave", "Sem dagesh: a letra suave"),
    { type: "heading", text: "Mapik: o ponto no he do fim" },
    {
      type: "paragraph",
      text: "Um ponto dentro do he no fim da palavra se chama mapik. Ele mostra que esse he é uma consoante de verdade, que se pronuncia. Sem o ponto, o he do fim é só um apoio para a vogal e não se ouve.",
    },
    { type: "example", hebrew: GAVOAH, translit: "ga·vo·ah", meaning: "ser alto (he com mapik)" },
    { type: "heading", text: "Maqef: o tracinho que liga" },
    {
      type: "paragraph",
      text: "O maqef é um traço pequeno, parecido com um hífen, que liga duas palavras. As palavras ligadas se leem juntas, como se fossem uma só.",
    },
    { type: "example", hebrew: SPEC_WORDS.alHaaretz, translit: "al-ha·a·retz", meaning: "sobre a terra", reference: "Gênesis 1:15" },
    { type: "heading", text: "Pontos do shin e do sin; sof pasuk" },
    {
      type: "paragraph",
      text: "O ponto no alto à direita da letra shin faz ela soar “sh”, e o ponto no alto à esquerda faz ela soar “s”. No fim de cada versículo aparece o sof pasuk, que marca onde o versículo termina.",
    },
    {
      type: "table",
      caption: "Os marcadores",
      headers: ["Sinal", "Nome", "Para que serve"],
      rows: MARKERS.map(({ sign, name, role }) => [sign, name, role]),
    },
  ],
};

/**
 * A timeline with only the dated facts that Gesenius' Hebrew Grammar (S-004) states, each with its
 * section. The dates are the ones of that 1910 book; newer studies may refine them.
 */
export const HISTORY_LESSON: Lesson = {
  id: "history",
  title: "Um pouco de história do hebraico escrito",
  references: ["Gesenius' Hebrew Grammar, §2 e §7"],
  blocks: [
    {
      type: "paragraph",
      text: "O hebraico que lemos na Bíblia foi escrito primeiro só com consoantes. Os sinais das vogais, que vimos nas lições, vieram muito tempo depois. Estes são alguns marcos dessa história, com as datas que a gramática de Gesenius registra.",
    },
    {
      type: "table",
      caption: "Marcos da história do hebraico escrito",
      headers: ["Quando", "O que aconteceu", "De onde vem"],
      rows: [
        ["Por volta de 850 a.C.", "Mesa, rei de Moabe, mandou gravar numa pedra a história das suas guerras com Israel (a guerra que aparece em 2 Reis 3). A língua da inscrição é parente do hebraico.", "Gesenius, §2"],
        ["Século VIII a.C. (provavelmente)", "Uma inscrição de seis linhas em hebraico antigo foi escrita no túnel que leva água à piscina de Siloé, em Jerusalém. Ela só foi encontrada em junho de 1880.", "Gesenius, §2"],
        ["140 e 139 a.C.", "O príncipe macabeu Simão mandou fazer moedas com escrita hebraica, que estão entre os textos hebraicos mais antigos que chegaram até nós.", "Gesenius, §2"],
        ["Séculos VI e VII d.C.", "Estudiosos judeus foram criando, aos poucos, os sinais das vogais, para que a leitura correta não se perdesse.", "Gesenius, §7"],
        ["Primeira metade do século X d.C.", "Em Tiberíades, os estudiosos Ben-Asher e Ben-Naftali deixaram versões um pouco diferentes do texto com vogais. As edições impressas da Bíblia Hebraica seguem, em geral, o texto de Ben-Asher.", "Gesenius, §7"],
      ],
    },
    {
      type: "callout",
      kind: "atencao",
      text: "Estas datas são as do livro de Gesenius, de 1910. Estudos mais novos podem acertar alguns detalhes, e as datas com “por volta” ou “provavelmente” são aproximadas.",
    },
  ],
};

export const LEVEL1_LESSONS: readonly Lesson[] = [ALPHABET_LESSON, HISTORY_LESSON, CONSONANTS_LESSON, VOWELS_LESSON, MARKERS_LESSON];
