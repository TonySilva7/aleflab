import type { Card, Deck } from "@/features/flashcards/model/Card";
import { nounState } from "@/features/hebrew/model/morphology";
import { CONSTRUCT_CHAINS, ROOT_FAMILIES, STATE_NOUNS, VERB_EXAMPLES, VERBAL_CLAUSES } from "../level3/analysis";
import { passageWordAudio, verbAudio } from "../audio/audioClips";
import { firstMeaning, mainPart } from "../passages/words";

// Revisado por uma pessoa (D-071). Cards are calculated from the analysis of the Genesis
// passages (OSHB, S-001) and the lexicon (S-003). Portuguese meanings are drafts.
const card = (deckId: string, id: string, faces: { front: string; back: string; audio?: string }): Card => ({
  id: `${deckId}-${id}`,
  deckId,
  kind: "vocab",
  ...faces,
});

export const NOUN_STATES_DECK: Deck = {
  id: "noun-states",
  title: "Substantivos: absoluto e construto",
  description: "Substantivos de Gênesis e o estado de cada um.",
  cards: STATE_NOUNS.flatMap(({ word }) => {
    const main = mainPart(word);
    const state = main && nounState(main);
    return state ? [card("noun-states", word.id, { front: word.text, back: `${word.translit} · ${firstMeaning(word.meaning)} · estado ${state}`, audio: passageWordAudio(word.translit) })] : [];
  }),
};

export const CONSTRUCT_CHAINS_DECK: Deck = {
  id: "construct-chains",
  title: "Substantivos ligados (construto)",
  description: "Dois substantivos que se ligam: o primeiro depende do segundo.",
  cards: CONSTRUCT_CHAINS.map(({ first, second }) =>
    card("construct-chains", first.id, {
      front: `${first.text} ${second.text}`,
      back: `${first.translit} ${second.translit} · ${firstMeaning(first.meaning)} + ${firstMeaning(second.meaning)} (o primeiro substantivo, no estado construto, depende do segundo)`,
    }),
  ),
};

export const VERB_FORMS_DECK: Deck = {
  id: "verb-forms",
  title: "Formas do verbo",
  description: "Verbos de Gênesis: a família (stem) e a forma de cada um.",
  cards: VERB_EXAMPLES.map(({ located: { word }, verb }) =>
    card("verb-forms", word.id, { front: word.text, back: `${word.translit} · ${firstMeaning(word.meaning)} (verbo) · ${verb.stem}, ${verb.form}`, audio: verbAudio(word.translit) }),
  ),
};

export const ROOTS_DECK: Deck = {
  id: "roots",
  title: "Raízes",
  description: "Três letras que guardam a ideia, e as palavras de Gênesis que nascem delas.",
  cards: ROOT_FAMILIES.map((family) =>
    card("roots", family.root, {
      front: Array.from(family.root).join(" "),
      back: `Raiz da ideia “${family.meaning}”. Em Gênesis: ${family.forms.map((form) => `${form.text} (${form.translit})`).join(", ")}`,
    }),
  ),
};

export const VERBAL_CLAUSES_DECK: Deck = {
  id: "verbal-clauses",
  title: "A frase verbal",
  description: "Frases de Gênesis em que o verbo vem primeiro e depois quem faz a ação.",
  cards: VERBAL_CLAUSES.map(({ verb, subject }) =>
    card("verbal-clauses", verb.id, {
      front: `${verb.text} ${subject.text}`,
      back: `${verb.translit} ${subject.translit} · verbo (${firstMeaning(verb.meaning)}) + ${firstMeaning(subject.meaning)}: o verbo vem primeiro`,
    }),
  ),
};
