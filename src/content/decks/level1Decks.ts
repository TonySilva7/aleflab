import type { Card, Deck } from "@/features/flashcards/model/Card";
import { letterAudio, vowelAudio } from "../audio/audioClips";
import { BEGADKEFAT_SOUNDS } from "../level1/begadkefatSounds";
import { LETTERS } from "../level1/alphabet";
import { CONSONANT_FAMILIES } from "../level1/families";
import { DAGESH_EXAMPLES, DAGESH_KIND_LABELS } from "../level1/dageshExamples";
import { MARKERS, VOWEL_SIGNS } from "../level1/signs";

// Revisado por uma pessoa (D-071). Every card is built from the data of
// src/content/level1, whose Hebrew comes from Unicode code points (S-005) and whose
// explanations follow Gesenius (S-004).
const card = (deckId: string, id: string, faces: { front: string; back: string; audio?: string }): Card => ({
  id: `${deckId}-${id}`,
  deckId,
  kind: "vocab",
  ...faces,
});

export const ALPHABET_DECK: Deck = {
  id: "alphabet",
  title: "Letras do alfabeto",
  description: "As 22 letras do hebraico, com o nome e o som de cada uma.",
  cards: LETTERS.map(({ id, letter, name, sound }) =>
    card("alphabet", id, { front: letter, back: `${name} · ${sound}`, audio: letterAudio(id) }),
  ),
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
      return letter ? [card("consonant-families", letter.id, { front: letter.letter, back: `${letter.name} · família: ${family.title}`, audio: letterAudio(letter.id) })] : [];
    }),
  ),
};

export const VOWEL_SIGNS_DECK: Deck = {
  id: "vowel-signs",
  title: "Sinais das vogais",
  description: "Os sinaizinhos que dão som de vogal às letras.",
  cards: VOWEL_SIGNS.map(({ id, sign, name, sound }) => card("vowel-signs", id, { front: sign, back: `${name} · ${sound}`, audio: vowelAudio(id) })),
};

export const MARKERS_DECK: Deck = {
  id: "markers",
  title: "Marcadores",
  description: "Pontos e tracinhos que mudam como a letra é lida.",
  cards: MARKERS.map(({ id, sign, name, role }) =>
    // Both dageshes are the same dot, so their cards ask how to tell them apart instead of showing it.
    id.startsWith("dagesh")
      ? { id: `markers-${id}`, deckId: "markers", kind: "concept" as const, front: `Como saber que o ponto dentro da letra é o ${name}?`, back: role }
      : card("markers", id, { front: sign, back: `${name} · ${role}` }),
  ),
};

/** Is the dot a strong or a light dagesh, or is the letter soft? Each card shows the neighbors that decide it. */
export const DAGESH_CONTEXT_DECK: Deck = {
  id: "dagesh-context",
  title: "Que dagesh é este?",
  description: "Palavras da Bíblia com o ponto dentro da letra. Olhe a letra de antes e a palavra de antes para decidir.",
  cards: DAGESH_EXAMPLES.map((example) => ({
    id: `dagesh-context-${example.id}`,
    deckId: "dagesh-context",
    kind: "concept" as const,
    front: `Olhe a letra ${example.letterName} (${example.letter}) na palavra ${example.word.text} (${example.reference}).${example.previous ? ` A palavra de antes é ${example.previous.text}.` : ""}${example.startsText ? " É a primeira palavra do texto." : ""} Que ponto ela tem?`,
    back: `${DAGESH_KIND_LABELS[example.kind]}. ${example.why}`,
  })),
};

/** The hard and the soft sound of the six begadkefat letters, each with its recording. */
export const BEGADKEFAT_SOUNDS_DECK: Deck = {
  id: "begadkefat-sounds",
  title: "Letras duras e suaves",
  description: "As seis letras begadkefat, com o som duro (com dagesh) e o som suave (sem dagesh). Vire o cartão e ouça.",
  cards: BEGADKEFAT_SOUNDS.map((sound) =>
    card("begadkefat-sounds", sound.id, {
      front: sound.hebrew,
      back: `${sound.name} ${sound.label} · ${sound.written}`,
      audio: sound.audio,
    }),
  ),
};

