export interface Letter {
  readonly id: string;
  /** The letter as written in Hebrew. */
  readonly letter: string;
  /** Name written with Portuguese letters (alef, bet, ...). */
  readonly name: string;
  /** How the letter sounds, in plain language. */
  readonly sound: string;
  /** The special shape used at the end of a word, for the five letters that have one. */
  readonly finalForm?: string;
}
