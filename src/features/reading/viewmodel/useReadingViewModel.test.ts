import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GENESIS_PASSAGES } from "@/content/passages/genesis1";
import { READING_NOTES } from "@/content/reading/notes";
import { PASSAGE_TRANSLATIONS } from "@/content/reading/translations";
import { useReadingViewModel } from "./useReadingViewModel";

const passage = GENESIS_PASSAGES[1];
const translation = PASSAGE_TRANSLATIONS[passage.id];
const render = () => renderHook(() => useReadingViewModel(passage, READING_NOTES, translation));
const firstWords = (result: ReturnType<typeof render>["result"]) => result.current.verses[0].words;

describe("useReadingViewModel", () => {
  it("starts by reading without help: only the Hebrew with its vowels", () => {
    const { result } = render();

    expect(result.current.mode).toBe("read");
    expect(
      firstWords(result).every(
        (word) => !word.translit && !word.meaning && word.highlights.length === 0,
      ),
    ).toBe(true);
    expect(result.current.translation).toBeUndefined();
  });

  it("ignores the help layers until the learner chooses to check", () => {
    const { result } = render();

    act(() => result.current.toggleLayer("translit"));
    act(() => result.current.selectWord(firstWords(result)[0].id));

    expect(result.current.layers.translit).toBe(false);
    expect(result.current.selected).toBeUndefined();
  });

  it("lets the learner hide the vowels while reading, and shows only consonants", () => {
    const { result } = render();
    const withVowels = firstWords(result)[0].text;

    act(() => result.current.toggleLayer("vowels"));

    expect(firstWords(result)[0].text).not.toBe(withVowels);
    expect(firstWords(result)[0].text).toMatch(/^[א-ת]+$/);
  });

  it("turns on every layer when checking, including the translation of the verse", () => {
    const { result } = render();

    act(() => result.current.startChecking());

    expect(result.current.mode).toBe("check");
    expect(firstWords(result)[0].translit).toBeTruthy();
    expect(result.current.translation).toBe(translation);
    expect(result.current.verses[0].words.some((word) => word.highlights.length > 0)).toBe(true);
  });

  it("lets the learner switch a layer off while checking", () => {
    const { result } = render();
    act(() => result.current.startChecking());

    act(() => result.current.toggleLayer("meaning"));

    expect(firstWords(result).every((word) => word.meaning === undefined)).toBe(true);
  });

  it("opens the panel of a word with its parts, its dictionary form and what to observe", () => {
    const { result } = render();
    act(() => result.current.startChecking());
    const furtive = result.current.verses[0].words[4];

    act(() => result.current.selectWord(furtive.id));

    expect(result.current.selected?.text).toBe(furtive.text);
    expect(result.current.selected?.parts.map((part) => part.role)).toEqual([
      "preposição",
      "substantivo",
    ]);
    expect(result.current.selected?.observations.join(" ")).toContain("patach");
    expect(result.current.verses[0].words[4].isSelected).toBe(true);
  });

  it("closes the panel when the same word is chosen again", () => {
    const { result } = render();
    act(() => result.current.startChecking());
    const id = firstWords(result)[2].id;

    act(() => result.current.selectWord(id));
    act(() => result.current.selectWord(id));

    expect(result.current.selected).toBeUndefined();
  });

  it("goes back to reading without help and forgets the chosen word", () => {
    const { result } = render();
    act(() => result.current.startChecking());
    act(() => result.current.selectWord(firstWords(result)[2].id));

    act(() => result.current.backToReading());

    expect(result.current.mode).toBe("read");
    expect(result.current.selected).toBeUndefined();
    expect(firstWords(result).every((word) => !word.translit)).toBe(true);
  });

  it("shows the root of a verb in the panel", () => {
    const { result } = render();
    act(() => result.current.startChecking());
    const verb = result.current.verses[0].words[0];

    act(() => result.current.selectWord(verb.id));

    expect(result.current.selected?.dictionary?.root).toHaveLength(3);
  });

  it("has no translation for a passage that has none, and says so", () => {
    const { result } = renderHook(() =>
      useReadingViewModel(GENESIS_PASSAGES[0], READING_NOTES, undefined),
    );

    expect(result.current.hasTranslation).toBe(false);
    act(() => result.current.startChecking());
    expect(result.current.translation).toBeUndefined();
  });
});
