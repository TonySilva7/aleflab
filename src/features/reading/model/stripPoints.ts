// Niqqud, dagesh, shin and sin dots and the other points; the maqef (U+05BE) and the sof pasuk
// (U+05C3) are punctuation and stay.
const POINTS = /[ְ-ׇֽֿׁׂׅׄ]/g;

/** The text as written without vowels: only the consonants, the maqef and the sof pasuk. */
export function stripPoints(text: string): string {
  return text.replace(POINTS, "");
}
