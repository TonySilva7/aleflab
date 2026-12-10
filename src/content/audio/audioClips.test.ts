import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PASSAGES } from "../passages";
import { PASSAGE_WORDS } from "../passages/words";
import { LETTERS } from "../level1/alphabet";
import { VOWEL_SIGNS } from "../level1/signs";
import { BEGADKEFAT_SOUNDS } from "../level1/begadkefatSounds";
import { VOCABULARY_WORDS } from "../level2/vocabulary";
import { VERB_EXAMPLES } from "../level3/analysis";
import { BEGADKEFAT_IDS, NOUN_SLUGS, VERB_SLUGS, WORD_AUDIO, begadkefatAudio, letterAudio, nounAudio, passageAudio, passageWordAudio, verbAudio, vocabularyAudio, vowelAudio } from "./audioClips";

const fileOf = (path: string | undefined) => join(process.cwd(), "public", "audio", path ?? "missing");

describe("audio clips", () => {
  it("has a recording for every one of the 22 letters", () => {
    expect(LETTERS).toHaveLength(22);
    expect(LETTERS.every((letter) => existsSync(fileOf(letterAudio(letter.id))))).toBe(true);
  });

  it("has no recording for something that is not a letter", () => {
    expect(letterAudio("nope")).toBeUndefined();
    expect(begadkefatAudio("alef", "dagesh")).toBeUndefined();
  });

  it("has the hard and the soft sound of each of the six begadkefat letters", () => {
    expect(BEGADKEFAT_IDS).toHaveLength(6);
    for (const id of BEGADKEFAT_IDS) {
      expect(existsSync(fileOf(begadkefatAudio(id, "dagesh")))).toBe(true);
      expect(existsSync(fileOf(begadkefatAudio(id, "sem-dagesh")))).toBe(true);
    }
  });

  it("has a recording for every one of the 12 vowel signs taught on the site", () => {
    expect(VOWEL_SIGNS).toHaveLength(12);
    expect(VOWEL_SIGNS.every((sign) => existsSync(fileOf(vowelAudio(sign.id))))).toBe(true);
    expect(vowelAudio("nope")).toBeUndefined();
  });

  it("plays the recording of the hatef segol for the sheva, which has none of its own", () => {
    expect(vowelAudio("sheva")).toBe("vowels/hatef-segol.mp3");
    expect(vowelAudio("sheva")).toBe(vowelAudio("hatef-segol"));
    expect(existsSync(fileOf("vowels/sheva.mp3"))).toBe(false);
  });

  it("ships no recording that nothing uses", async () => {
    const { readdirSync } = await import("node:fs");
    const used = [
      ...LETTERS.map((letter) => letterAudio(letter.id)),
      ...BEGADKEFAT_SOUNDS.map((sound) => sound.audio),
      ...VOWEL_SIGNS.map((sign) => vowelAudio(sign.id)),
      ...PASSAGES.map((passage) => passageAudio(passage.id)),
      ...VERB_SLUGS.map((slug) => verbAudio(slug)),
      ...NOUN_SLUGS.map((slug) => nounAudio(slug)),
      ...VOCABULARY_WORDS.map((word) => vocabularyAudio(word.id)),
    ];
    const shipped = ["letters", "begadkefat", "vowels", "passages", "verbs", "nouns", "vocabulary"].flatMap((dir) => readdirSync(fileOf(dir)).map((name) => `${dir}/${name}`));

    expect(shipped.sort()).toEqual([...new Set(used)].sort());
  });

  it("has a recording for each of the 17 verb forms analyzed in Genesis, found by their transliteration", () => {
    expect(VERB_EXAMPLES).toHaveLength(17);
    expect(VERB_EXAMPLES.every(({ located }) => existsSync(fileOf(verbAudio(located.word.translit))))).toBe(true);
    expect(VERB_SLUGS.every((slug) => VERB_EXAMPLES.some(({ located }) => located.word.translit.replace(/'/g, "") === slug))).toBe(true);
    expect(verbAudio("leha'ir")).toBe("verbs/lehair.mp3");
    expect(verbAudio("ben")).toBeUndefined();
    expect(Object.keys(WORD_AUDIO).sort()).toEqual([...VERB_SLUGS, ...NOUN_SLUGS].sort());
  });

  it("has a recording for each of the 14 nouns of Genesis, and each one is a word of the passages", () => {
    const translits = PASSAGE_WORDS.map(({ word }) => word.translit.replace(/'/g, ""));

    expect(NOUN_SLUGS).toHaveLength(14);
    expect(NOUN_SLUGS.every((slug) => existsSync(fileOf(nounAudio(slug))) && translits.includes(slug))).toBe(true);
    expect(nounAudio("ha'aretz")).toBe("nouns/haaretz.mp3");
    expect(nounAudio("ben")).toBeUndefined();
  });

  it("finds the recording of a word of the readings, a verb or a noun, and nothing for the others", () => {
    expect(passageWordAudio("vayomer")).toBe("verbs/vayomer.mp3");
    expect(passageWordAudio("hashamayim")).toBe("nouns/hashamayim.mp3");
    expect(passageWordAudio("elohim")).toBeUndefined();
  });

  it("has a recording for each of the 100 words of the vocabulary, found by the Strong number", () => {
    expect(VOCABULARY_WORDS).toHaveLength(100);
    expect(VOCABULARY_WORDS.every((word) => existsSync(fileOf(vocabularyAudio(word.id))))).toBe(true);
    expect(vocabularyAudio("H430")).toBe("vocabulary/H430.mp3");
    expect(vocabularyAudio("H0")).toBeUndefined();
  });

  it("has a recording for every passage that can be read", () => {
    expect(PASSAGES.every((passage) => existsSync(fileOf(passageAudio(passage.id))))).toBe(true);
  });

  it("keeps the files small: every letter clip under 10 KB and the whole folder under 2 MB", async () => {
    const { statSync, readdirSync } = await import("node:fs");
    const size = (path: string) => statSync(fileOf(path)).size;
    const all = (dir: string) => readdirSync(fileOf(dir)).map((name) => `${dir}/${name}`);

    expect(LETTERS.every((letter) => size(letterAudio(letter.id) ?? "") < 10 * 1024)).toBe(true);
    expect(["letters", "begadkefat", "vowels", "passages", "verbs", "nouns", "vocabulary"].flatMap(all).reduce((sum, path) => sum + size(path), 0)).toBeLessThan(2 * 1024 * 1024);
  });
});

describe("BEGADKEFAT_SOUNDS", () => {
  it("has two sounds for each of the six letters, written and named", () => {
    expect(BEGADKEFAT_SOUNDS).toHaveLength(12);
    expect(BEGADKEFAT_SOUNDS.filter((sound) => sound.variant === "dagesh").map((sound) => sound.written)).toEqual(["b", "g", "d", "k", "p", "t"]);
    expect(BEGADKEFAT_SOUNDS.filter((sound) => sound.variant === "sem-dagesh").map((sound) => sound.written)).toEqual(["v", "gh", "dh", "ch", "f", "th"]);
  });

  it("builds the hard letter with the dagesh from code points, and the soft one without it", () => {
    const bet = BEGADKEFAT_SOUNDS.filter((sound) => sound.letterId === "bet");

    expect(bet[0].hebrew).toBe(`${String.fromCodePoint(0x05d1)}${String.fromCodePoint(0x05bc)}`);
    expect(bet[1].hebrew).toBe(String.fromCodePoint(0x05d1));
  });
});
