// Pronunciation recordings, prepared by scripts/audio/process_audio.py into public/audio (D-075).
// The values are paths inside public/audio, without the base path of the site.
import { LETTERS } from "../level1/alphabet";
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

/** Every vowel sign taught on the site has a recording of its sound. */
export function vowelAudio(signId: string): string | undefined {
  return VOWEL_SIGNS.some((sign) => sign.id === signId) ? `vowels/${signId}.mp3` : undefined;
}

/** The Hebrew text of a passage, read slowly with pauses. */
export function passageAudio(passageId: string): string {
  return `passages/${passageId}.mp3`;
}
