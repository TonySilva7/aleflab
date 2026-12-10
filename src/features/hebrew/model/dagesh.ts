import { splitLetters } from "./splitLetters";

// Rules from Gesenius' Hebrew Grammar §12, §13, §20 and §21 (docs/sources.md, S-004).
const DAGESH = "ּ";
const SHEVA = "ְ";
const VOWEL_SIGN = /[ֱ-ׇֻ]/;
/** The letters bet, gimel, dalet, kaf, pe and tav, which have a hard and a soft sound. */
const BEGADKEFAT = "בגדכפת";
/** Letters that only write a vowel at the end of a word (alef, he, vav, yod). */
const VOWEL_LETTERS = "אהוי";

/** What a dagesh in a letter is, and why. A letter that is not bgdkpt can only have a strong one. */
export type DageshReason =
  | "not-bgdkpt" // only the strong dagesh is possible in this letter
  | "after-vowel" // a vowel comes right before the letter: strong
  | "after-silent-sheva" // no vowel before the letter, only a shevá at rest: light
  | "word-start-after-consonant" // first letter, after a word that ends in a letter without vowel: light
  | "text-start"; // first letter of the first word of a verse: light

export interface DageshVerdict {
  readonly kind: "forte" | "leve";
  readonly reason: DageshReason;
  /** The letter that has the dagesh. */
  readonly letter: string;
}

/** A letter without dagesh in bgdkpt that is certainly soft, because a vowel comes right before it. */
export interface SoftLetter {
  readonly letter: string;
}

export interface WordContext {
  /** The word right before in the same verse; none at the start of a verse. */
  readonly previousWord?: string;
}

const hasVowelSign = (cluster: string): boolean => VOWEL_SIGN.test(cluster);

/** A vav with a dagesh and no vowel is a shureq: it writes the vowel û. */
const isShureq = (cluster: string): boolean =>
  cluster[0] === "ו" &&
  cluster.includes(DAGESH) &&
  !hasVowelSign(cluster) &&
  !cluster.includes(SHEVA);

const carriesVowel = (cluster: string): boolean => hasVowelSign(cluster) || isShureq(cluster);

function isShureqOrMapik(cluster: string, index: number, count: number): boolean {
  const isMapik = cluster[0] === "ה" && index === count - 1;
  return isShureq(cluster) || isMapik;
}

/** True when the word ends in a consonant that has no vowel: the next word then starts a new syllable. */
export function endsWithoutVowel(word: string): boolean {
  const last = splitLetters(word).at(-1);
  if (last === undefined) return false;
  return !hasVowelSign(last) && !VOWEL_LETTERS.includes(last[0]);
}

function verdictOf(
  clusters: readonly string[],
  index: number,
  context: WordContext,
): DageshVerdict | undefined {
  const letter = clusters[index][0];
  if (!BEGADKEFAT.includes(letter)) return { kind: "forte", reason: "not-bgdkpt", letter };
  if (index > 0) {
    const before = clusters[index - 1];
    // A bgdkpt letter with a shevá and a dagesh after a vowel (as in the second bet of "in the
    // animals") is a special case of Gesenius §21 d, which the simple rules do not explain.
    if (hasVowelSign(before))
      return clusters[index].includes(SHEVA)
        ? undefined
        : { kind: "forte", reason: "after-vowel", letter };
    if (before.includes(SHEVA)) return { kind: "leve", reason: "after-silent-sheva", letter };
    return undefined; // after a vowel letter: not covered by the simple rules
  }
  if (context.previousWord === undefined) return { kind: "leve", reason: "text-start", letter };
  if (endsWithoutVowel(context.previousWord))
    return { kind: "leve", reason: "word-start-after-consonant", letter };
  return undefined; // after a vowel the dagesh depends on the accent: not covered
}

/** Every dagesh of a word that the simple rules can explain; the others are left out on purpose. */
export function dageshVerdicts(word: string, context: WordContext = {}): readonly DageshVerdict[] {
  const clusters = splitLetters(word);
  return clusters.flatMap((cluster, index) => {
    if (!cluster.includes(DAGESH) || isShureqOrMapik(cluster, index, clusters.length)) return [];
    return verdictOf(clusters, index, context) ?? [];
  });
}

/** The bgdkpt letters of a word that have no dagesh and come right after a vowel: soft (v, f, kh...). */
export function softLetters(word: string): readonly SoftLetter[] {
  const clusters = splitLetters(word);
  return clusters.flatMap((cluster, index) => {
    const isSoft =
      index > 0 &&
      BEGADKEFAT.includes(cluster[0]) &&
      !cluster.includes(DAGESH) &&
      carriesVowel(clusters[index - 1]);
    return isSoft ? [{ letter: cluster[0] }] : [];
  });
}
