const FIRST_LETTER = 0x05d0; // alef
const LAST_LETTER = 0x05ea; // tav

export interface AlphabetGlyph {
  readonly letter: string;
  readonly codePoint: string;
}

/**
 * Every letter of the Unicode Hebrew block, final forms included (22 letters + 5 final forms),
 * generated from the code points so no Hebrew is typed here. It only exercises the font.
 */
export const ALPHABET_GLYPHS: readonly AlphabetGlyph[] = Array.from(
  { length: LAST_LETTER - FIRST_LETTER + 1 },
  (_, index) => {
    const code = FIRST_LETTER + index;
    return {
      letter: String.fromCodePoint(code),
      codePoint: `U+${code.toString(16).toUpperCase().padStart(4, "0")}`,
    };
  },
);
