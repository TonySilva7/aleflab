// A letter (alef to tav) followed by its niqqud, dagesh, shin/sin dot and cantillation marks.
// The maqef (U+05BE), paseq (U+05C0), sof pasuk (U+05C3) and nun hafukha (U+05C6) are
// punctuation, not marks, so they are left out on purpose.
const LETTER_WITH_MARKS = /[א-ת][֑-ׇֽֿׁׂׅׄ]*/g;

/**
 * Splits a single Hebrew word into letters, each with the signs that belong to it.
 * It is meant for words without spaces or punctuation (those characters are dropped).
 */
export function splitLetters(word: string): readonly string[] {
  return word.match(LETTER_WITH_MARKS) ?? [];
}
