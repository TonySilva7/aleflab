import type { SyllabifiedWord } from "@/features/hebrew/model/Word";
import type { Quiz } from "@/features/quiz/model/Question";

// TODO(conteúdo): needs human review (docs/content-todo.md). Hebrew words are extracted verbatim from
// spec section 6.6; each is cut into syllables following the transliteration and the types the spec gives.
// Wrong options of the multiple choice questions and the true/false statements are written in Portuguese
// from the facts of spec sections 6.1 to 6.3.

const MELECH: SyllabifiedWord = {
  id: "word-melech",
  hebrew: "מֶלֶךְ",
  translit: "melech",
  syllables: [
    {"text": "מֶ", "translit": "me", "kind": "aberta"},
    {"text": "לֶךְ", "translit": "lech", "kind": "fechada"},
  ],
};

const SHALOM: SyllabifiedWord = {
  id: "word-shalom",
  hebrew: "שָׁלוֹם",
  translit: "shalom",
  syllables: [
    {"text": "שָׁ", "translit": "sha", "kind": "aberta"},
    {"text": "לוֹם", "translit": "lom", "kind": "fechada"},
  ],
};

const MIDBAR: SyllabifiedWord = {
  id: "word-midbar",
  hebrew: "מִדְבָּר",
  translit: "midbar",
  syllables: [
    {"text": "מִדְ", "translit": "mid", "kind": "fechada"},
    {"text": "בָּר", "translit": "bar", "kind": "fechada"},
  ],
};

const MALKA: SyllabifiedWord = {
  id: "word-malka",
  hebrew: "מַלְכָּה",
  translit: "malka",
  syllables: [
    {"text": "מַלְ", "translit": "mal", "kind": "fechada"},
    {"text": "כָּה", "translit": "ka", "kind": "aberta"},
  ],
};

const HAADAM: SyllabifiedWord = {
  id: "word-haadam",
  hebrew: "הָאָדָם",
  translit: "haadam",
  syllables: [
    {"text": "הָ", "translit": "ha", "kind": "aberta"},
    {"text": "אָ", "translit": "a", "kind": "aberta"},
    {"text": "דָם", "translit": "dam", "kind": "fechada"},
  ],
};

export const LESSON_QUIZ: Quiz = {
  id: "lesson",
  title: "Quiz de sílabas e guturais",
  description: "Perguntas e exercícios sobre divisão silábica e guturais.",
  questions: [
    {"type": "mcq", "id": "mcq-shewa-hatef-not-vowels", "prompt": "Por que o shevá e o hatef não entram na contagem de vogais?", "options": ["Porque só aparecem no começo das palavras.", "Porque não têm peso para formar uma sílaba sozinhos: o shevá mudo só marca o fim da sílaba e o hatef é uma semivogal.", "Porque são sempre pronunciados como consoantes."], "answer": 1, "explanation": "Não têm peso para formar sílaba sozinhos: o shevá mudo só marca o fim da sílaba e o hatef é semivogal. Por isso o número de vogais é igual ao número de sílabas."},
    {"type": "mcq", "id": "mcq-strong-dagesh", "prompt": "Qual é o papel do dagesh forte na divisão silábica?", "options": ["Dobra a letra e divide a sílaba nela.", "Indica que a letra não é pronunciada.", "Transforma a consoante em vogal."], "answer": 0, "explanation": "O dagesh forte dobra a letra e divide a sílaba nela. Exemplo: הַשָּׁמַיִם lê-se hash·sha·ma·yim."},
    {"type": "mcq", "id": "mcq-aaretz-kamatz", "prompt": "Por que הָאָרֶץ tem kamatz sob o artigo e não patach + dagesh?", "options": ["Porque o artigo sempre leva kamatz.", "Porque o he é uma letra muda.", "Porque o alef rejeita o dagesh forte; compensa-se alongando a vogal, e a sílaba fica aberta."], "answer": 2, "explanation": "O alef é gutural e rejeita o dagesh forte. Como compensação, a vogal do artigo se alonga (kamatz) e a sílaba fica aberta: ha·a·retz."},
    {"type": "mcq", "id": "mcq-ruach-order", "prompt": "Em רוּחַ, em que ordem lemos?", "options": ["Primeiro a gutural, depois o patach (ru-ha).", "Primeiro o patach, depois a gutural (ru-ach).", "O patach não é lido."], "answer": 1, "explanation": "É o patach furtivo: aparece quando ח ou ע é a última letra da palavra e é lido antes da consoante (ru-ach, e não ru-ha)."},
    {"type": "mcq", "id": "mcq-compound-sheva", "prompt": "Se vejo um shevá composto, o que concluo?", "options": ["Que a sílaba é fechada.", "Que a palavra é um verbo.", "Que a letra é uma gutural."], "answer": 2, "explanation": "As guturais nunca levam shevá simples; levam shevá composto (hatef). Se há um shevá composto, a letra é uma gutural."},
    {"type": "mcq", "id": "mcq-mapik", "prompt": "O que o mapik indica no ה final?", "options": ["Que é uma consoante pronunciada (aspirada), e não uma letra muda.", "Que a palavra termina em sílaba aberta.", "Que a letra deve ser lida antes da vogal."], "answer": 0, "explanation": "O mapik é o ponto dentro do ה final: indica uma consoante pronunciada, e não uma letra muda de apoio vocálico (mater lectionis)."},
    {"type": "tf", "id": "tf-vowels-equal-syllables", "prompt": "O número de vogais de uma palavra é igual ao número de sílabas.", "answer": true, "explanation": "Toda sílaba tem exatamente uma vogal, então o número de vogais é igual ao número de sílabas."},
    {"type": "tf", "id": "tf-sheva-is-vowel", "prompt": "O shevá conta como vogal na divisão silábica.", "answer": false, "explanation": "Shevá e hatef (shevá composto) não contam como vogais na divisão."},
    {"type": "tf", "id": "tf-syllable-starts-with-consonant", "prompt": "Toda sílaba começa com uma consoante.", "answer": true, "explanation": "Toda sílaba começa com consoante e tem exatamente uma vogal."},
    {"type": "tf", "id": "tf-gutturals-take-dagesh", "prompt": "As guturais aceitam o dagesh forte.", "answer": false, "explanation": "As guturais rejeitam o dagesh forte; a vogal se alonga como compensação."},
    {"type": "tf", "id": "tf-final-he-mapik-silent", "prompt": "O ה final com mapik é uma letra muda.", "answer": false, "explanation": "Com mapik, o ה final é uma consoante pronunciada (aspirada)."},
    {"type": "tf", "id": "tf-furtive-after-guttural", "prompt": "Em רוּחַ, o patach é lido depois do ח.", "answer": false, "explanation": "O patach furtivo é lido antes da gutural final: ru-ach."},
    {"type": "split", "id": "split-melech", "word": MELECH, "explanation": "me·lech: sílaba aberta + fechada. Há 2 vogais, então 2 sílabas."},
    {"type": "split", "id": "split-shalom", "word": SHALOM, "explanation": "sha·lom: sílaba aberta + fechada. Há 2 vogais, então 2 sílabas."},
    {"type": "split", "id": "split-midbar", "word": MIDBAR, "explanation": "mid·bar: sílaba fechada + fechada. O shevá mudo fecha a sílaba \"mid\"."},
    {"type": "split", "id": "split-malka", "word": MALKA, "explanation": "mal·ka: sílaba fechada + aberta. O he final é mudo (sem mapik), então a última sílaba soa e se comporta como aberta."},
    {"type": "split", "id": "split-haadam", "word": HAADAM, "explanation": "ha·a·dam: sílaba aberta + aberta + fechada. O alef gutural faz o artigo se alongar."},
    {"type": "count-vowels", "id": "count-melech", "word": MELECH, "answer": 2, "explanation": "O número de vogais é igual ao número de sílabas: me·lech tem 2."},
    {"type": "count-vowels", "id": "count-shalom", "word": SHALOM, "answer": 2, "explanation": "O número de vogais é igual ao número de sílabas: sha·lom tem 2."},
    {"type": "count-vowels", "id": "count-midbar", "word": MIDBAR, "answer": 2, "explanation": "O número de vogais é igual ao número de sílabas: mid·bar tem 2."},
    {"type": "count-vowels", "id": "count-malka", "word": MALKA, "answer": 2, "explanation": "O número de vogais é igual ao número de sílabas: mal·ka tem 2."},
    {"type": "count-vowels", "id": "count-haadam", "word": HAADAM, "answer": 3, "explanation": "O número de vogais é igual ao número de sílabas: ha·a·dam tem 3."},
  ],
};
