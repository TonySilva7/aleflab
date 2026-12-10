import type { Lesson } from "@/features/lessons/model/Lesson";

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

