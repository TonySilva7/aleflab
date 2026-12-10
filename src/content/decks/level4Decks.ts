import type { Card, Deck } from "@/features/flashcards/model/Card";
import { describePart, ROLE_LABELS, roleOf } from "@/features/hebrew/model/morphology";
import { passageWordAudio } from "../audio/audioClips";
import { firstMeaning, mainPart, uniqueByText, PASSAGE_WORDS } from "../passages/words";

// Revisado por uma pessoa (D-071). Cards come from the OSHB analysis of the passages.
const STUDIED_WORDS = 40;

export const ANALYZED_WORDS = uniqueByText(PASSAGE_WORDS.filter(({ word }) => word.meaning && mainPart(word))).slice(0, STUDIED_WORDS);

export const PASSAGE_WORDS_DECK: Deck = {
  id: "passage-words",
  title: "Palavras para analisar",
  description: "Palavras dos versículos de Gênesis, com as suas partes e a sua classe.",
  cards: ANALYZED_WORDS.flatMap(({ word }): Card[] => {
    const main = mainPart(word);
    return main
      ? [{ id: `passage-words-${word.id}`, deckId: "passage-words", kind: "vocab", front: word.text, back: `${word.translit} · ${firstMeaning(word.meaning)} · ${describePart(main)}`, audio: passageWordAudio(word.translit) }]
      : [];
  }),
};

export const WORD_CLASSES = [...new Set(ANALYZED_WORDS.flatMap(({ word }) => (mainPart(word) ? [ROLE_LABELS[roleOf(mainPart(word) ?? { morph: "" , text: "", translit: "", lemma: "" })]] : [])))];
