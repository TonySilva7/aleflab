// Pronunciation recordings, prepared by scripts/audio/process_audio.py into public/audio (D-075).
// The values are paths inside public/audio, without the base path of the site.
import { audioSlug } from "@/shared/lib/audioSlug";
import { LETTERS } from "../level1/alphabet";
import { VOCABULARY_WORDS } from "../level2/vocabulary";
import { VOWEL_SIGNS } from "../level1/signs";

/** The six letters with a hard and a soft sound, in the order of the alphabet. */
export const BEGADKEFAT_IDS = ["bet", "gimel", "dalet", "kaf", "pe", "tav"] as const;

export type BegadkefatId = (typeof BEGADKEFAT_IDS)[number];
export type BegadkefatVariant = "dagesh" | "sem-dagesh";

/** Every letter has a recording of its pronunciation. */
export function letterAudio(letterId: string): string | undefined {
  return LETTERS.some((letter) => letter.id === letterId) ? `letters/${letterId}.mp3` : undefined;
}

/** The hard sound (with the dagesh) and the soft sound (without it) of the six begadkefat letters. */
export function begadkefatAudio(letterId: string, variant: BegadkefatVariant): string | undefined {
  return (BEGADKEFAT_IDS as readonly string[]).includes(letterId) ? `begadkefat/${letterId}-${variant}.mp3` : undefined;
}

/** A sign that has no recording of its own plays the one of another sign (chosen by the author). */
const VOWEL_AUDIO_ALIASES: Readonly<Record<string, string>> = { sheva: "hatef-segol" };

/** Every vowel sign taught on the site has a recording of its sound; the sheva plays the one of the hatef segol. */
export function vowelAudio(signId: string): string | undefined {
  if (!VOWEL_SIGNS.some((sign) => sign.id === signId)) return undefined;
  return `vowels/${VOWEL_AUDIO_ALIASES[signId] ?? signId}.mp3`;
}

/** Every word of the vocabulary (100) has a recording, found by its Strong number, which is unique. */
export function vocabularyAudio(wordId: string): string | undefined {
  return VOCABULARY_WORDS.some((word) => word.id === wordId) ? `vocabulary/${wordId}.mp3` : undefined;
}

/** The 17 verb forms of Genesis 1 that have a recording, by their transliteration without the apostrophe. */
export const VERB_SLUGS = [
  "bara", "haita", "merachefet", "vayomer", "yehi", "vaihi", "vayar", "vayavdel", "vayikra",
  "kara", "lehavdil", "vehayu", "lehair", "naase", "veyirdu", "haromes", "vayivra",
] as const;

/** The recording of a verb form, found by its transliteration ("leha'ir" is stored as "lehair"). */
export function verbAudio(translit: string): string | undefined {
  const slug = audioSlug(translit);
  return (VERB_SLUGS as readonly string[]).includes(slug) ? `verbs/${slug}.mp3` : undefined;
}

/** The 14 nouns of Genesis 1:1-2 and 1:4-5 that have a recording, named like the verbs. */
export const NOUN_SLUGS = [
  "bereshit", "hashamayim", "haaretz", "vehaaretz", "tohu", "vavohu", "vechoshech",
  "pene", "tehom", "veruach", "hamayim", "or", "haor", "hachoshech",
] as const;

export function nounAudio(translit: string): string | undefined {
  const slug = audioSlug(translit);
  return (NOUN_SLUGS as readonly string[]).includes(slug) ? `nouns/${slug}.mp3` : undefined;
}

/** The recording of a word of the readings (a verb or a noun), found by its transliteration. */
export function passageWordAudio(translit: string): string | undefined {
  return verbAudio(translit) ?? nounAudio(translit);
}

/** The recordings of the words of the readings, by name: a plain object, so a page can hand it to the screen. */
export const WORD_AUDIO: Readonly<Record<string, string>> = Object.fromEntries([
  ...VERB_SLUGS.map((slug) => [slug, `verbs/${slug}.mp3`]),
  ...NOUN_SLUGS.map((slug) => [slug, `nouns/${slug}.mp3`]),
]);

/** The Hebrew text of a passage, read slowly with pauses. */
export function passageAudio(passageId: string): string {
  return `passages/${passageId}.mp3`;
}
