import { describe, expect, it } from "vitest";
import { DECKS } from "./decks";
import { QUIZZES } from "./quiz";

// Progress, "Meus erros" cards and quiz answers are saved in the browser by id. These ids were
// released in phases 2 and 3 and must never be renamed or removed (decision D-030).
const PINNED_DECK_IDS = ["vocabulary", "concepts"];
const PINNED_CARD_IDS = [
  "vocabulary-av-pai",
  "vocabulary-ben-filho",
  "vocabulary-bat-filha",
  "vocabulary-ish-homem",
  "vocabulary-nashim-mulheres",
  "vocabulary-almana-viuva",
  "vocabulary-shekel-siclo",
  "vocabulary-sha-ul-saul",
  "vocabulary-melech-rei",
  "vocabulary-shalom-paz",
  "vocabulary-ruach-espirito-vento",
  "vocabulary-rakia-firmamento",
  "vocabulary-ben-entre",
  "vocabulary-ha-aretz-a-terra",
  "vocabulary-hashamayim-os-ceus",
  "vocabulary-elohim-deus",
  "vocabulary-laila-noite",
  "vocabulary-yom-dia",
  "concepts-syllable-types",
  "concepts-open-or-closed",
  "concepts-not-a-vowel",
  "concepts-strong-dagesh",
  "concepts-silent-or-vocal-sheva",
  "concepts-guttural-rules",
  "concepts-furtive-patach",
  "concepts-mapik",
  "concepts-hatef",
  "concepts-final-he-alef",
  "concepts-maqef",
];
const PINNED_QUESTION_IDS = [
  "mcq-shewa-hatef-not-vowels",
  "mcq-strong-dagesh",
  "mcq-aaretz-kamatz",
  "mcq-ruach-order",
  "mcq-compound-sheva",
  "mcq-mapik",
  "tf-vowels-equal-syllables",
  "tf-sheva-is-vowel",
  "tf-syllable-starts-with-consonant",
  "tf-gutturals-take-dagesh",
  "tf-final-he-mapik-silent",
  "tf-furtive-after-guttural",
  "split-melech",
  "split-shalom",
  "split-midbar",
  "split-malka",
  "split-haadam",
  "count-melech",
  "count-shalom",
  "count-midbar",
  "count-malka",
  "count-haadam",
];

describe("ids saved in the browser", () => {
  it("still exist: decks", () => {
    expect(DECKS.map((deck) => deck.id)).toEqual(expect.arrayContaining(PINNED_DECK_IDS));
  });

  it("still exist: cards", () => {
    const cardIds = DECKS.flatMap((deck) => deck.cards.map((card) => card.id));

    expect(cardIds).toEqual(expect.arrayContaining(PINNED_CARD_IDS));
  });

  it("still exist: quiz questions, which name the 'Meus erros' cards", () => {
    const questionIds = QUIZZES.flatMap((quiz) => quiz.questions.map((question) => question.id));

    expect(questionIds).toEqual(expect.arrayContaining(PINNED_QUESTION_IDS));
  });
});
