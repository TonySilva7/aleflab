import type { Deck } from "@/features/flashcards/model/Card";
import { CONCEPTS_DECK } from "./conceptsDeck";
import { PASSAGE_WORDS_DECK } from "./level4Decks";
import {
  CONSTRUCT_CHAINS_DECK,
  NOUN_STATES_DECK,
  ROOTS_DECK,
  VERBAL_CLAUSES_DECK,
  VERB_FORMS_DECK,
} from "./level3Decks";
import {
  ARTICLE_DECK,
  CONJUNCTIONS_DECK,
  GENDER_NUMBER_DECK,
  OBJECT_MARKER_DECK,
  PREPOSITIONS_DECK,
  VOCABULARY_DECKS,
} from "./level2Decks";
import {
  ALPHABET_DECK,
  ALPHABET_FINALS_DECK,
  BEGADKEFAT_SOUNDS_DECK,
  CONSONANT_FAMILIES_DECK,
  DAGESH_CONTEXT_DECK,
  MARKERS_DECK,
  VOWEL_SIGNS_DECK,
} from "./level1Decks";
import { VOCABULARY_DECK } from "./vocabularyDeck";

/** Every deck offered to the learner; a new deck is a new file added to this list. */
export const DECKS: readonly Deck[] = [
  ALPHABET_DECK,
  ALPHABET_FINALS_DECK,
  CONSONANT_FAMILIES_DECK,
  BEGADKEFAT_SOUNDS_DECK,
  VOWEL_SIGNS_DECK,
  MARKERS_DECK,
  DAGESH_CONTEXT_DECK,
  VOCABULARY_DECK,
  CONCEPTS_DECK,
  ...VOCABULARY_DECKS,
  ARTICLE_DECK,
  OBJECT_MARKER_DECK,
  PREPOSITIONS_DECK,
  CONJUNCTIONS_DECK,
  GENDER_NUMBER_DECK,
  NOUN_STATES_DECK,
  CONSTRUCT_CHAINS_DECK,
  VERB_FORMS_DECK,
  ROOTS_DECK,
  VERBAL_CLAUSES_DECK,
  PASSAGE_WORDS_DECK,
];

export function findDeck(deckId: string): Deck | undefined {
  return DECKS.find((deck) => deck.id === deckId);
}
