import { nounState } from "@/features/hebrew/model/morphology";
import type { Quiz } from "@/features/quiz/model/Question";
import { CONSTRUCT_CHAINS, ROOT_FAMILIES, STATE_NOUNS, VERB_EXAMPLES, VERBAL_CLAUSES } from "../level3/analysis";
import { firstMeaning, mainPart } from "../passages/words";
import { buildChoiceQuiz, type ChoiceItem } from "./choiceQuiz";

// TODO(conteúdo): draft (docs/content-todo.md). Questions are calculated from the analysis of the
// Genesis passages; wrong options are real answers of the same kind.
const STATES = ["absoluto", "construto"];

const stateItems: readonly ChoiceItem[] = STATE_NOUNS.flatMap(({ word }) => {
  const main = mainPart(word);
  const state = main && nounState(main);
  return state
    ? [{ id: word.id, prompt: `A palavra ${word.text} (${firstMeaning(word.meaning)}) está no estado absoluto ou construto?`, answer: state, explanation: `${word.text} está no estado ${state}.`, candidates: STATES }]
    : [];
});

export const NOUN_STATES_QUIZ: Quiz = buildChoiceQuiz(
  { id: "noun-states", title: "Quiz dos substantivos", description: "Absoluto ou construto?", idPrefix: "substantivos" },
  [
    ...stateItems,
    ...CONSTRUCT_CHAINS.map(({ first, second }) => ({
      id: `${first.id}-ligacao`,
      prompt: `Em ${first.text} ${second.text}, qual palavra está no estado construto?`,
      answer: first.text,
      explanation: `${first.text} está no estado construto: ela depende de ${second.text}.`,
      candidates: [second.text],
    })),
  ],
);

const formAnswers = [...new Set(VERB_EXAMPLES.map(({ verb }) => verb.form))];
const stemAnswers = [...new Set(VERB_EXAMPLES.map(({ verb }) => verb.stem))];

export const VERB_FORMS_QUIZ: Quiz = buildChoiceQuiz(
  { id: "verb-forms", title: "Quiz dos verbos", description: "A forma e a família de cada verbo.", idPrefix: "verbos" },
  VERB_EXAMPLES.flatMap(({ located: { word }, verb }): ChoiceItem[] => [
    { id: `${word.id}-forma`, prompt: `Qual é a forma do verbo ${word.text} (${firstMeaning(word.meaning)})?`, answer: verb.form, explanation: `${word.text} está no ${verb.form}.`, candidates: formAnswers },
    { id: `${word.id}-familia`, prompt: `Em qual família (stem) está o verbo ${word.text}?`, answer: verb.stem, explanation: `${word.text} está no ${verb.stem}.`, candidates: stemAnswers },
  ]),
);

const spaced = (root: string) => Array.from(root).join(" ");

export const ROOTS_QUIZ: Quiz = buildChoiceQuiz(
  { id: "roots", title: "Quiz das raízes", description: "Descubra a raiz de cada verbo.", idPrefix: "raizes" },
  ROOT_FAMILIES.flatMap((family) =>
    family.forms.map((form) => ({
      id: `${form.id}-raiz`,
      prompt: `Qual é a raiz da palavra ${form.text} (${form.translit})?`,
      answer: spaced(family.root),
      explanation: `${form.text} vem da raiz ${spaced(family.root)}, que guarda a ideia de “${family.meaning}”.`,
      candidates: ROOT_FAMILIES.map((other) => spaced(other.root)),
    })),
  ),
);

export const SYNTAX_QUIZ: Quiz = buildChoiceQuiz(
  { id: "syntax", title: "Quiz da frase", description: "Ache o verbo e entenda como a frase se monta.", idPrefix: "sintaxe" },
  VERBAL_CLAUSES.map(({ verb, subject }) => ({
    id: verb.id,
    prompt: `Em ${verb.text} ${subject.text}, qual palavra é o verbo?`,
    answer: verb.text,
    explanation: `${verb.text} é o verbo, e ele vem primeiro. ${subject.text} é quem faz a ação.`,
    candidates: [subject.text],
  })),
);

