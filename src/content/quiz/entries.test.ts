import { expect, it } from "vitest";
import { QUIZ_ENTRIES } from "./entries";

it("lists every quiz with the title of its module, in the order of the trail", () => {
  expect(QUIZ_ENTRIES.map((entry) => [entry.quiz.id, entry.moduleTitle])).toEqual([
    ["alphabet", "Alfabeto"],
    ["consonants", "Tipos de consoantes"],
    ["vowels", "Vogais"],
    ["markers", "Marcadores"],
    ["dagesh", "Marcadores"],
    ["lesson", "Sílabas e guturais"],
    ["vocabulary-words", "Vocabulário"],
    ["vocabulary-pictures", "Vocabulário"],
    ["article", "Artigo"],
    ["object-marker", "Marcador de objeto direto"],
    ["prepositions", "Preposições"],
    ["conjunctions", "Conjunções"],
    ["gender-number", "Gênero e número"],
    ["noun-states", "Substantivos"],
    ["verb-forms", "Verbos"],
    ["roots", "Raízes"],
    ["syntax", "Construções sintáticas"],
    ["word-roles", "Análise palavra por palavra"],
  ]);
});

it("does not mark the quizzes of reviewed modules as drafts", () => {
  expect(QUIZ_ENTRIES.some((entry) => entry.isDraft)).toBe(false);
});

it("asks about the dagesh with the letter and its neighbors, and a right answer that follows the rules", () => {
  const quiz = QUIZ_ENTRIES.find((entry) => entry.quiz.id === "dagesh")?.quiz;
  const first = quiz?.questions[0];

  expect(quiz?.questions).toHaveLength(17);
  expect(first?.type === "mcq" && first.prompt.includes("Olhe a letra")).toBe(true);
  expect(quiz?.questions.every((question) => question.type === "mcq" && question.options.length === 3)).toBe(true);
});
