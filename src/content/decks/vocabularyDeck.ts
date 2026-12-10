import type { Deck } from "@/features/flashcards/model/Card";

// Revisado por uma pessoa (D-071): meanings and readings come from spec section 6.5 and still need human
// review (see docs/content-todo.md). Hebrew is extracted verbatim from the spec.
export const VOCABULARY_DECK: Deck = {
  id: "vocabulary",
  title: "Primeiras palavras",
  description: "Palavras da Bíblia Hebraica para começar, com leitura e significado.",
  cards: [
    { id: "vocabulary-av-pai", deckId: "vocabulary", kind: "vocab", front: "אָב", back: "av · pai" },
    { id: "vocabulary-ben-filho", deckId: "vocabulary", kind: "vocab", front: "בֵּן", back: "ben · filho" },
    { id: "vocabulary-bat-filha", deckId: "vocabulary", kind: "vocab", front: "בַּת", back: "bat · filha" },
    { id: "vocabulary-ish-homem", deckId: "vocabulary", kind: "vocab", front: "אִישׁ", back: "ish · homem" },
    { id: "vocabulary-nashim-mulheres", deckId: "vocabulary", kind: "vocab", front: "נָשִׁים", back: "nashim · mulheres" },
    { id: "vocabulary-almana-viuva", deckId: "vocabulary", kind: "vocab", front: "אַלְמָנָה", back: "almana · viúva" },
    { id: "vocabulary-shekel-siclo", deckId: "vocabulary", kind: "vocab", front: "שֶׁקֶל", back: "shekel · siclo" },
    { id: "vocabulary-sha-ul-saul", deckId: "vocabulary", kind: "vocab", front: "שָׁאוּל", back: "sha'ul · Saul" },
    { id: "vocabulary-melech-rei", deckId: "vocabulary", kind: "vocab", front: "מֶלֶךְ", back: "melech · rei" },
    { id: "vocabulary-shalom-paz", deckId: "vocabulary", kind: "vocab", front: "שָׁלוֹם", back: "shalom · paz" },
    { id: "vocabulary-ruach-espirito-vento", deckId: "vocabulary", kind: "vocab", front: "רוּחַ", back: "ruach · espírito/vento" },
    { id: "vocabulary-rakia-firmamento", deckId: "vocabulary", kind: "vocab", front: "רָקִיעַ", back: "rakia · firmamento" },
    { id: "vocabulary-ben-entre", deckId: "vocabulary", kind: "vocab", front: "בֵּין", back: "ben · entre" },
    { id: "vocabulary-ha-aretz-a-terra", deckId: "vocabulary", kind: "vocab", front: "הָאָרֶץ", back: "ha'aretz · a terra" },
    { id: "vocabulary-hashamayim-os-ceus", deckId: "vocabulary", kind: "vocab", front: "הַשָּׁמַיִם", back: "hashamayim · os céus" },
    { id: "vocabulary-elohim-deus", deckId: "vocabulary", kind: "vocab", front: "אֱלֹהִים", back: "Elohim · Deus" },
    { id: "vocabulary-laila-noite", deckId: "vocabulary", kind: "vocab", front: "לַיְלָה", back: "laila · noite" },
    { id: "vocabulary-yom-dia", deckId: "vocabulary", kind: "vocab", front: "יוֹם", back: "yom · dia" },
  ],
};
