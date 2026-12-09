import { expect, it } from "vitest";
import { QUIZ_ENTRIES } from "./entries";

it("lists every quiz with the title of its module, in the order of the trail", () => {
  expect(QUIZ_ENTRIES.map((entry) => [entry.quiz.id, entry.moduleTitle])).toEqual([
    ["alphabet", "Alfabeto"],
    ["consonants", "Tipos de consoantes"],
    ["vowels", "Vogais"],
    ["markers", "Marcadores"],
    ["lesson", "Sílabas e guturais"],
    ["vocabulary-words", "Vocabulário"],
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

it("marks quizzes of draft modules as drafts", () => {
  expect(QUIZ_ENTRIES.every((entry) => entry.isDraft)).toBe(true);
});
