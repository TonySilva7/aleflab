import type { Card, Deck } from "@/features/flashcards/model/Card";
import { nounAgreement, roleOf } from "@/features/hebrew/model/morphology";
import { passageWordAudio, vocabularyAudio } from "../audio/audioClips";
import { PARTICLE_WORDS } from "../level2/particles";
import { prefixesWithRole } from "../level2/prefixes";
import { VOCABULARY_WORDS } from "../level2/vocabulary";
import { visualOf } from "../level2/visuals";
import { firstMeaning, mainPart, partWithRole, uniqueByText, wordsWithRole, PASSAGE_WORDS } from "../passages/words";

// Revisado por uma pessoa (D-071). Cards are built from the generated vocabulary
// and particles (S-001, S-003), from the prefixes (Gesenius, S-004) and from the words of the
// Genesis passages (S-001). Portuguese meanings and readings are drafts.
const card = (deckId: string, id: string, faces: { front: string; back: string; visual?: string; audio?: string }): Card => ({
  id: `${deckId}-${id}`,
  deckId,
  kind: "vocab",
  ...faces,
});

const THEME_IDS: Readonly<Record<string, string>> = {
  "Deus e pessoas": "pessoas",
  "Criação e natureza": "natureza",
  "O corpo": "corpo",
  "Casa e lugares": "lugares",
  "Palavras e ideias": "ideias",
  "Ações (verbos)": "acoes",
};

export const VOCABULARY_THEMES: readonly string[] = Object.keys(THEME_IDS);

export const VOCABULARY_DECKS: readonly Deck[] = VOCABULARY_THEMES.map((theme) => {
  const id = `vocab-${THEME_IDS[theme]}`;
  return {
    id,
    title: `Vocabulário: ${theme}`,
    description: `Palavras da Bíblia Hebraica sobre “${theme.toLowerCase()}”, com leitura e significado.`,
    cards: VOCABULARY_WORDS.filter((word) => word.theme === theme).map((word) =>
      card(id, word.id, {
        front: word.hebrew,
        back: `${word.translit} · ${word.meaning}${word.kind === "verbo" ? " (verbo)" : ""}`,
        visual: visualOf(word.id),
        audio: vocabularyAudio(word.id),
      }),
    ),
  };
});

const particlesOf = (kind: "preposicao" | "conjuncao") => PARTICLE_WORDS.filter((word) => word.kind === kind);

export const ARTICLE_DECK: Deck = {
  id: "article",
  title: "O artigo",
  description: "O artigo “o, a, os, as” e palavras de Gênesis que o usam.",
  cards: [
    ...prefixesWithRole("artigo").map((prefix) =>
      card("article", prefix.id, { front: prefix.hebrew, back: `${prefix.translit} · ${prefix.meaning} (fica grudado na palavra)` }),
    ),
    ...wordsWithRole("artigo").flatMap(({ word }) => {
      const article = partWithRole(word, "artigo");
      const meaning = firstMeaning(word.meaning);
      return article && meaning
        ? [card("article", word.id, { front: word.text, back: `${word.translit} · ${meaning} (com o artigo ${article.text})`, audio: passageWordAudio(word.translit) })]
        : [];
    }),
  ],
};

const markerPairs = uniqueByText(
  wordsWithRole("objeto-direto").filter(({ word, next }) => next?.meaning !== undefined && !word.parts.some((part) => roleOf(part) === "sufixo")),
);

export const OBJECT_MARKER_DECK: Deck = {
  id: "object-marker",
  title: "O marcador de objeto direto",
  description: "A palavrinha que aponta quem ou o que recebe a ação.",
  cards: [
    ...PARTICLE_WORDS.filter((word) => word.kind === "objeto-direto").map((word) =>
      card("object-marker", word.id, { front: word.hebrew, back: `${word.translit} · ${word.meaning}` }),
    ),
    ...markerPairs.flatMap(({ word, next }) =>
      next
        ? [card("object-marker", word.id, { front: `${word.text} ${next.text}`, back: `${word.translit} ${next.translit} · ${firstMeaning(next.meaning)} (o marcador não se traduz)` })]
        : [],
    ),
  ],
};

export const PREPOSITIONS_DECK: Deck = {
  id: "prepositions",
  title: "Preposições",
  description: "Palavrinhas que mostram lugar, direção e ligação: as que se grudam e as que ficam separadas.",
  cards: [
    ...prefixesWithRole("preposicao").map((prefix) =>
      card("prepositions", prefix.id, { front: prefix.hebrew, back: `${prefix.translit} · ${prefix.meaning} (fica grudada na palavra)` }),
    ),
    ...particlesOf("preposicao").map((word) => card("prepositions", word.id, { front: word.hebrew, back: `${word.translit} · ${word.meaning}` })),
  ],
};

export const CONJUNCTIONS_DECK: Deck = {
  id: "conjunctions",
  title: "Conjunções",
  description: "Palavras que ligam outras palavras e frases.",
  cards: [
    ...prefixesWithRole("conjuncao").map((prefix) =>
      card("conjunctions", prefix.id, { front: prefix.hebrew, back: `${prefix.translit} · ${prefix.meaning} (fica grudada na palavra)` }),
    ),
    ...particlesOf("conjuncao").map((word) => card("conjunctions", word.id, { front: word.hebrew, back: `${word.translit} · ${word.meaning}` })),
  ],
};

/** Nouns of the passages whose gender, number and meaning are known, once each. */
export const AGREEMENT_NOUNS = uniqueByText(
  PASSAGE_WORDS.filter(({ word }) => {
    const main = mainPart(word);
    // Elohim is left out: a beginner exercise on number would need an explanation of its own.
    return main !== undefined && main.lemma !== "430" && roleOf(main) === "substantivo" && nounAgreement(main) !== undefined && word.meaning !== undefined;
  }),
).slice(0, 20);

export const GENDER_NUMBER_DECK: Deck = {
  id: "gender-number",
  title: "Gênero e número",
  description: "Substantivos de Gênesis: masculino ou feminino, singular ou plural.",
  cards: AGREEMENT_NOUNS.flatMap(({ word }) => {
    const main = mainPart(word);
    const agreement = main && nounAgreement(main);
    return agreement
      ? [card("gender-number", word.id, { front: word.text, back: `${word.translit} · ${firstMeaning(word.meaning)} · ${agreement.gender}, ${agreement.number}`, audio: passageWordAudio(word.translit) })]
      : [];
  }),
};
