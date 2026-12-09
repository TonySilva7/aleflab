import { roleOf, type PartRole } from "@/features/hebrew/model/morphology";
import type { PassageWord, WordPart } from "@/features/hebrew/model/Passage";
import { GENESIS_PASSAGES } from "./genesis1";

export interface LocatedWord {
  readonly word: PassageWord;
  /** For instance "Gênesis 1:14". */
  readonly reference: string;
  /** The word that follows in the same verse. */
  readonly next?: PassageWord;
}

/** Every word of the passages, in reading order, with where it is and what comes next. */
export const PASSAGE_WORDS: readonly LocatedWord[] = GENESIS_PASSAGES.flatMap((passage) =>
  passage.verses.flatMap((verse) =>
    verse.words.map((word, index) => ({ word, reference: verse.reference, next: verse.words[index + 1] })),
  ),
);

/** The main part of a word: the last one that is not a pronominal suffix. */
export function mainPart(word: PassageWord): WordPart | undefined {
  return [...word.parts].reverse().find((part) => roleOf(part) !== "sufixo");
}

export function partWithRole(word: PassageWord, role: PartRole): WordPart | undefined {
  return word.parts.find((part) => roleOf(part) === role);
}

/** The first of the alternative meanings ("brilhar; iluminar" gives "brilhar"). */
export function firstMeaning(meaning: string | undefined): string | undefined {
  return meaning?.split(";")[0].trim();
}

/** The first occurrence of each distinct spelling, so that cards and questions do not repeat. */
export function uniqueByText(items: readonly LocatedWord[]): readonly LocatedWord[] {
  const seen = new Set<string>();
  return items.filter(({ word }) => (seen.has(word.text) ? false : Boolean(seen.add(word.text))));
}

/** Words that have a part with the given role, once each. */
export function wordsWithRole(role: PartRole): readonly LocatedWord[] {
  return uniqueByText(PASSAGE_WORDS.filter(({ word }) => partWithRole(word, role) !== undefined));
}
