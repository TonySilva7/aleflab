/** The name under which a recording of a word is stored: its transliteration without the apostrophe ("leha'ir" is "lehair"). */
export function audioSlug(translit: string): string {
  return translit.replace(/'/g, "");
}
