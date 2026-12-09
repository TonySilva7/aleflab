import { nounState, roleOf, verbForm, type VerbForm } from "@/features/hebrew/model/morphology";
import type { PassageWord, WordPart } from "@/features/hebrew/model/Passage";
import { rootLetters } from "@/features/hebrew/model/rootLetters";
import { firstMeaning, mainPart, PASSAGE_WORDS, uniqueByText, type LocatedWord } from "../passages/words";

// Everything here is calculated from the Genesis passages (OSHB, S-001): the grammar comes from the
// morphology codes, the roots from the dictionary form of the lexicon (S-003). Nothing is typed.
const roleOfMain = (word: PassageWord) => {
  const main = mainPart(word);
  return main ? roleOf(main) : undefined;
};

/** Nouns whose state (absolute or construct) is known and that have a meaning, once each. */
export const STATE_NOUNS: readonly LocatedWord[] = uniqueByText(
  PASSAGE_WORDS.filter(({ word }) => {
    const main = mainPart(word);
    const state = main && nounState(main);
    return word.meaning !== undefined && main?.lemma !== "430" && (state === "absoluto" || state === "construto");
  }),
);

export interface ConstructChain {
  readonly first: PassageWord;
  readonly second: PassageWord;
  readonly reference: string;
}

const hasRoles = (word: PassageWord, allowed: readonly string[]) => word.parts.every((part) => allowed.includes(roleOf(part)));

/**
 * A noun in the construct state followed by the noun it depends on ("the face of the deep").
 * Strict on purpose: the first word has no pronominal suffix (a suffix makes it a different
 * construction), and the second is a noun that carries at most an article. Each pair once.
 */
export const CONSTRUCT_CHAINS: readonly ConstructChain[] = (() => {
  const chains = PASSAGE_WORDS.flatMap(({ word, next, reference }) => {
    const main = mainPart(word);
    const isChain = main && nounState(main) === "construto" && hasRoles(word, ["conjuncao", "preposicao", "substantivo"]) && word.meaning && next?.meaning && hasRoles(next, ["artigo", "substantivo"]) && roleOfMain(next) === "substantivo";
    return isChain && next ? [{ first: word, second: next, reference }] : [];
  });
  const seen = new Set<string>();
  return chains.filter(({ first, second }) => (seen.has(`${first.text} ${second.text}`) ? false : Boolean(seen.add(`${first.text} ${second.text}`))));
})();

export interface VerbExample {
  readonly located: LocatedWord;
  readonly verb: VerbForm;
}

/** Verbs with a meaning and a known stem and form, once each. */
export const VERB_EXAMPLES: readonly VerbExample[] = uniqueByText(
  PASSAGE_WORDS.filter(({ word }) => roleOfMain(word) === "verbo" && word.meaning !== undefined),
).flatMap((located) => {
  const main = mainPart(located.word);
  const verb = main && verbForm(main);
  return verb ? [{ located, verb }] : [];
});

export interface RootFamily {
  readonly root: string;
  readonly meaning: string;
  /** The different spellings of the verb found in the passages. */
  readonly forms: readonly PassageWord[];
}

/** Verbs that appear in more than one form: the same three letters, different words. */
export const ROOT_FAMILIES: readonly RootFamily[] = (() => {
  const byLemma = new Map<string, PassageWord[]>();
  for (const { word } of PASSAGE_WORDS) {
    const main = mainPart(word);
    if (!main || roleOf(main) !== "verbo" || !word.lemmaHebrew || !word.meaning) continue;
    byLemma.set(main.lemma, [...(byLemma.get(main.lemma) ?? []), word]);
  }
  return [...byLemma.values()]
    .map((words) => ({ root: rootLetters(words[0].lemmaHebrew ?? ""), meaning: firstMeaning(words[0].meaning) ?? "", forms: uniqueByText(words.map((word) => ({ word, reference: "" }))).map(({ word }) => word) }))
    .filter((family) => family.forms.length >= 2 && family.root.length === 3)
    .sort((first, second) => second.forms.length - first.forms.length);
})();

export interface VerbalClause {
  readonly verb: PassageWord;
  readonly subject: PassageWord;
  readonly reference: string;
}

const GOD = "430";
const THERE_IS = "1961";

/**
 * A conjugated verb followed by the noun that does the action, so that the verb comes first.
 * Strict on purpose: the next word is "God" with no prefix (as in the example of Gesenius §140,
 * "and God said"), or the verb is "to be" in the sequential imperfect or the jussive ("and there
 * was evening", "let there be light"), where the noun is the subject. Nouns after other verbs may be
 * an object or a predicate, so they are left out.
 */
const isFiniteSubjectless = (form: string) => form === "imperfeito sequencial" || form === "jussivo";

/** A bare noun with a meaning: one part, no prefix. */
function asBareNoun(word: PassageWord | undefined): WordPart | undefined {
  const main = word && mainPart(word);
  return word?.meaning && main && word.parts.length === 1 && roleOf(main) === "substantivo" ? main : undefined;
}

/** The noun that is the subject of the verb, when the rules above say so. */
function subjectOf(word: PassageWord, next: PassageWord | undefined): PassageWord | undefined {
  const main = mainPart(word);
  const verb = main && verbForm(main);
  const noun = asBareNoun(next);
  if (!main || !verb || !noun) return undefined;
  const thereIs = main.lemma === THERE_IS && isFiniteSubjectless(verb.form);
  return noun.lemma === GOD || thereIs ? next : undefined;
}

export const VERBAL_CLAUSES: readonly VerbalClause[] = PASSAGE_WORDS.flatMap(({ word, next, reference }) => {
  const subject = subjectOf(word, next);
  return subject ? [{ verb: word, subject, reference }] : [];
});
