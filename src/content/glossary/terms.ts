import type { GlossaryTerm } from "@/features/glossary/model/GlossaryTerm";

// Revisado por uma pessoa (D-071). Written for children (docs/content-todo.md). Each definition repeats what
// the lesson of its module says, and the lesson cites its sources (Gesenius, S-004; OSHB, S-001).
type Entry = readonly [id: string, term: string, definition: string, moduleId: string];

const ENTRIES: readonly Entry[] = [
  ["consoante", "Consoante", "Uma letra do alfabeto hebraico. As 22 letras são todas consoantes.", "alfabeto"],
  ["forma-final", "Forma final", "O desenho especial que cinco letras ganham quando aparecem no fim de uma palavra.", "alfabeto"],
  ["gutural", "Gutural", "Uma letra feita na garganta: alef, he, chet e ayin. As guturais têm regras especiais.", "tipos-de-consoantes"],
  ["sibilante", "Sibilante", "Uma letra com som de “s” ou de “ch”, como zayin, samech, tzadi e shin.", "tipos-de-consoantes"],
  ["begadkefat", "Begadkefat", "As seis letras bet, gimel, dalet, kaf, pe e tav, que têm um som duro (com dagesh) e um som suave (sem dagesh).", "tipos-de-consoantes"],
  ["vogal", "Vogal", "Um sinal colocado debaixo, dentro ou ao lado de uma consoante, que dá a ela um som de vogal.", "vogais"],
  ["niqqud", "Niqqud", "O conjunto de sinaizinhos de vogal e de outros pontos que ajudam a ler. Eles guiam a pronúncia.", "vogais"],
  ["meia-vogal", "Meia-vogal", "Uma vogal bem curtinha: o shevá e os hatefs. Ela não conta na hora de contar as sílabas.", "vogais"],
  ["dagesh-forte", "Dagesh forte", "Um ponto dentro da letra que a dobra e divide a sílaba nela. Vem sempre depois de uma vogal.", "marcadores"],
  ["dagesh-leve", "Dagesh leve", "Um ponto dentro de bet, gimel, dalet, kaf, pe ou tav que mostra o som duro da letra. Nunca vem depois de uma vogal.", "marcadores"],
  ["mapik", "Mapik", "Um ponto dentro do he no fim da palavra. Mostra que esse he é uma consoante de verdade, que se pronuncia.", "marcadores"],
  ["maqef", "Maqef", "Um tracinho parecido com um hífen que liga duas palavras, que passam a ser lidas juntas.", "marcadores"],
  ["sof-pasuk", "Sof pasuk", "O sinal que aparece no fim de cada versículo.", "marcadores"],
  ["mater-lectionis", "Mater lectionis", "Uma letra (como vav ou yod) que ajuda a mostrar uma vogal, em vez de ser lida como consoante.", "alfabeto"],
  ["silaba", "Sílaba", "Um pedaço da palavra com uma vogal. Normalmente começa com uma consoante.", "silabas-e-guturais"],
  ["silaba-aberta", "Sílaba aberta", "Uma sílaba que termina em vogal: consoante + vogal.", "silabas-e-guturais"],
  ["silaba-fechada", "Sílaba fechada", "Uma sílaba que termina em consoante: consoante + vogal + consoante.", "silabas-e-guturais"],
  ["sheva-mudo", "Shevá mudo", "Um shevá que não se pronuncia. Ele marca o fim de uma sílaba.", "silabas-e-guturais"],
  ["sheva-vocal", "Shevá vocal", "Um shevá que se pronuncia, como uma vogal bem curtinha. Aparece no começo da palavra.", "silabas-e-guturais"],
  ["hatef", "Shevá composto (hatef)", "Um shevá junto de uma vogal curta. É o que as guturais usam no lugar do shevá simples.", "silabas-e-guturais"],
  ["patach-furtivo", "Patach furtivo", "Um patach que aparece sob uma gutural no fim da palavra (chet ou ayin) e é lido antes da letra, como em ru-ach.", "silabas-e-guturais"],
  ["artigo", "Artigo definido", "A palavrinha que quer dizer “o”, “a”, “os” ou “as”. No hebraico ela fica sempre grudada na palavra.", "artigo"],
  ["objeto-direto", "Objeto direto", "Quem ou o que recebe a ação do verbo. Em “Deus criou o céu”, o objeto direto é “o céu”.", "objeto-direto"],
  ["marcador-objeto-direto", "Marcador de objeto direto", "A palavrinha que vem antes do objeto direto e o aponta. Ela não se traduz.", "objeto-direto"],
  ["preposicao", "Preposição", "Uma palavrinha que mostra lugar, direção ou ligação, como “em”, “para” e “de”.", "preposicoes"],
  ["conjuncao", "Conjunção", "Uma palavra que liga outras palavras ou frases. A mais comum é o “e”.", "conjuncoes"],
  ["genero", "Gênero", "Todo substantivo hebraico é masculino ou feminino. Não existe neutro.", "genero-e-numero"],
  ["numero", "Número", "Diz se a palavra fala de um só (singular) ou de vários (plural).", "genero-e-numero"],
  ["substantivo", "Substantivo", "A palavra que dá nome a pessoas, lugares, coisas e ideias.", "substantivos"],
  ["estado-absoluto", "Estado absoluto", "O estado de um substantivo que está sozinho, sem depender de outro substantivo depois dele.", "substantivos"],
  ["estado-construto", "Estado construto", "O estado de um substantivo que vem logo antes de outro substantivo, do qual depende (“a face do abismo”).", "substantivos"],
  ["verbo", "Verbo", "A palavra de ação ou de estado. O verbo hebraico tem duas formas de tempo, o perfeito e o imperfeito.", "verbos"],
  ["stem", "Família do verbo (stem)", "Um jeito de usar o verbo. A forma mais simples é o Qal. Outras são Niphal, Piel e Hiphil.", "verbos"],
  ["imperfeito-sequencial", "Imperfeito sequencial", "A forma de verbo com vav antes que conta o que aconteceu em seguida, como em “e disse Deus”.", "verbos"],
  ["raiz", "Raiz", "As três consoantes que guardam a ideia principal de uma família de palavras.", "raizes"],
  ["frase-verbal", "Frase verbal", "Uma frase com sujeito e um verbo conjugado. Em Gênesis, o verbo costuma vir primeiro.", "sintaxe"],
  ["frase-nominal", "Frase nominal", "Uma frase em que o sujeito e o predicado são substantivos, sem verbo.", "sintaxe"],
  ["forma-do-dicionario", "Forma do dicionário", "A forma em que uma palavra aparece nos dicionários. Para o verbo, é a que conta o que “ele” fez.", "vocabulario"],
];

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = ENTRIES.map(([id, term, definition, moduleId]) => ({ id, term, definition, moduleId }));
