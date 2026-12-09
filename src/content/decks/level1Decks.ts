import type { Card, Deck } from "@/features/flashcards/model/Card";
import { LETTERS } from "../level1/alphabet";
import { CONSONANT_FAMILIES } from "../level1/families";
import { MARKERS, VOWEL_SIGNS } from "../level1/signs";

// TODO(conteúdo): draft (docs/content-todo.md). Every card is built from the data of
// src/content/level1, whose Hebrew comes from Unicode code points (S-005) and whose
// explanations follow Gesenius (S-004).
const card = (deckId: string, id: string, faces: { front: string; back: string }): Card => ({
  id: `${deckId}-${id}`,
  deckId,
  kind: "vocab",
  ...faces,
});

export const ALPHABET_DECK: Deck = {
  id: "alphabet",
  title: "Letras do alfabeto",
  description: "As 22 letras do hebraico, com o nome e o som de cada uma.",
  cards: LETTERS.map(({ id, letter, name, sound }) => card("alphabet", id, { front: letter, back: `${name} · ${sound}` })),
};

export const ALPHABET_FINALS_DECK: Deck = {
  id: "alphabet-finals",
  title: "Letras finais",
  description: "As cinco letras que mudam de forma no fim da palavra.",
  cards: LETTERS.flatMap(({ id, letter, name, finalForm }) =>
    finalForm ? [card("alphabet-finals", id, { front: finalForm, back: `Forma final da letra ${name} (${letter}).` })] : [],
  ),
};

export const CONSONANT_FAMILIES_DECK: Deck = {
  id: "consonant-families",
  title: "Famílias de consoantes",
  description: "Guturais, sibilantes e begadkefat: a que família cada letra pertence.",
  cards: CONSONANT_FAMILIES.flatMap((family) =>
    family.letterIds.flatMap((letterId) => {
      const letter = LETTERS.find((candidate) => candidate.id === letterId);
      return letter ? [card("consonant-families", letter.id, { front: letter.letter, back: `${letter.name} · família: ${family.title}` })] : [];
    }),
  ),
};

export const VOWEL_SIGNS_DECK: Deck = {
  id: "vowel-signs",
  title: "Sinais das vogais",
  description: "Os sinaizinhos que dão som de vogal às letras.",
  cards: VOWEL_SIGNS.map(({ id, sign, name, sound }) => card("vowel-signs", id, { front: sign, back: `${name} · ${sound}` })),
};

export const MARKERS_DECK: Deck = {
  id: "markers",
  title: "Marcadores",
  description: "Pontos e tracinhos que mudam como a letra é lida.",
  cards: MARKERS.map(({ id, sign, name, role }) => card("markers", id, { front: sign, back: `${name} · ${role}` })),
};
