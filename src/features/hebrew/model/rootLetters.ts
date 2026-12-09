// Letters in their final shapes and the regular letters they stand for.
const REGULAR_FORM: Readonly<Record<string, string>> = {
  ך: "כ",
  ם: "מ",
  ן: "נ",
  ף: "פ",
  ץ: "צ",
};
const LETTER = /[א-ת]/g;

/** The consonants of a dictionary form: the root. Final shapes are written as regular letters. */
export function rootLetters(dictionaryForm: string): string {
  return (dictionaryForm.match(LETTER) ?? [])
    .map((letter) => REGULAR_FORM[letter] ?? letter)
    .join("");
}
