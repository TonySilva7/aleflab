import type { Quiz } from "@/features/quiz/model/Question";
import { LETTERS } from "../level1/alphabet";
import { CONSONANT_FAMILIES } from "../level1/families";
import { DAGESH_EXAMPLES, DAGESH_KIND_LABELS } from "../level1/dageshExamples";
import { MARKERS, VOWEL_SIGNS } from "../level1/signs";
import { buildChoiceQuiz, type ChoiceItem } from "./choiceQuiz";

// TODO(conteúdo): draft (docs/content-todo.md). Questions are built from the Level 1 data; the
// wrong options are other real answers of the same set.
const nameItems: readonly ChoiceItem[] = LETTERS.map(({ id, letter, name, sound }) => ({
  id: `nome-${id}`,
  prompt: `Como se chama esta letra: ${letter}?`,
  answer: name,
  explanation: `Esta letra se chama ${name}. ${sound}`,
}));

const finalItems: readonly ChoiceItem[] = LETTERS.flatMap(({ id, letter, name, finalForm }) =>
  finalForm
    ? [{ id: `final-${id}`, prompt: `Qual é a forma final da letra ${name} (${letter})?`, answer: finalForm, explanation: `No fim da palavra, a letra ${name} (${letter}) se escreve ${finalForm}.` }]
    : [],
);

export const ALPHABET_QUIZ: Quiz = buildChoiceQuiz(
  { id: "alphabet", title: "Quiz do alfabeto", description: "Reconheça as letras e as suas formas finais.", idPrefix: "alfabeto" },
  [...nameItems, ...finalItems],
);

const familyItems: readonly ChoiceItem[] = CONSONANT_FAMILIES.flatMap((family) =>
  family.letterIds.flatMap((letterId) => {
    const letter = LETTERS.find((candidate) => candidate.id === letterId);
    return letter
      ? [{ id: letter.id, prompt: `A letra ${letter.letter} (${letter.name}) pertence a qual família?`, answer: family.title, explanation: `${letter.name} é da família das ${family.title.toLowerCase()}. ${family.summary}` }]
      : [];
  }),
);

export const CONSONANTS_QUIZ: Quiz = buildChoiceQuiz(
  { id: "consonants", title: "Quiz das famílias de consoantes", description: "Descubra a família de cada letra.", idPrefix: "consoantes" },
  familyItems,
);

export const VOWELS_QUIZ: Quiz = buildChoiceQuiz(
  { id: "vowels", title: "Quiz das vogais", description: "Reconheça os sinais das vogais.", idPrefix: "vogais" },
  VOWEL_SIGNS.map(({ id, sign, name, sound }) => ({ id, prompt: `Como se chama este sinal: ${sign}?`, answer: name, explanation: `Este sinal é o ${name}. ${sound}` })),
);

export const MARKERS_QUIZ: Quiz = buildChoiceQuiz(
  { id: "markers", title: "Quiz dos marcadores", description: "Descubra para que serve cada marcador.", idPrefix: "marcadores" },
  MARKERS.map(({ id, sign, name, role }) => ({ id, prompt: `Para que serve o ${name} (${sign})?`, answer: role, explanation: `O ${name}: ${role}` })),
);

const DAGESH_CHOICES = Object.values(DAGESH_KIND_LABELS);

// TODO(conteúdo): draft. Each question names the letter and shows the neighbors that decide the
// answer; the answers are computed by features/hebrew/model/dagesh.ts from Gesenius §12 to §21.
export const DAGESH_QUIZ: Quiz = buildChoiceQuiz(
  { id: "dagesh", title: "Quiz: que dagesh é este?", description: "Olhe a letra de antes e a palavra de antes para decidir.", idPrefix: "dagesh" },
  DAGESH_EXAMPLES.map((example) => ({
    id: example.id,
    prompt: `Olhe a letra ${example.letterName} (${example.letter}) na palavra ${example.word.text} (${example.reference}).${example.previous ? ` A palavra de antes é ${example.previous.text}.` : ""}${example.startsText ? " É a primeira palavra do texto." : ""} Que ponto ela tem, se tiver algum?`,
    answer: DAGESH_KIND_LABELS[example.kind],
    explanation: `${DAGESH_KIND_LABELS[example.kind]}. ${example.why}`,
    candidates: DAGESH_CHOICES,
  })),
);

