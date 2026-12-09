const HEBREW_ONLY = /^[֐-׿יִ-ﭏ◌]+$/;

/** Whether the text is nothing but Hebrew (letters, signs, dotted circles), with no spaces. */
export function isHebrewOnly(text: string): boolean {
  return HEBREW_ONLY.test(text);
}
