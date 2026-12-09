/** A remark about one word of a passage ("what to observe"), written for the reader. */
export interface ReadingNote {
  readonly passageId: string;
  readonly verse: number;
  /** Position of the word in the verse, starting at 0. */
  readonly wordIndex: number;
  readonly note: string;
}
