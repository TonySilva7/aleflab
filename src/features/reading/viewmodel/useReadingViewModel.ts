import { useState } from "react";
import { describePart, ROLE_LABELS, roleOf } from "@/features/hebrew/model/morphology";
import type { Passage, PassageWord } from "@/features/hebrew/model/Passage";
import { rootLetters } from "@/features/hebrew/model/rootLetters";
import { highlightsOf, type Highlight } from "../model/highlights";
import type { ReadingNote } from "../model/ReadingNote";
import { readingWords, type ReadingWord } from "../model/readingWords";
import { stripPoints } from "../model/stripPoints";

export interface Layers {
  readonly vowels: boolean;
  readonly translit: boolean;
  readonly meaning: boolean;
  readonly highlights: boolean;
  readonly translation: boolean;
}

export type LayerId = keyof Layers;
export type ReadingMode = "read" | "check";

/** Reading without help shows only the Hebrew with its vowels. */
const READING_LAYERS: Layers = {
  vowels: true,
  translit: false,
  meaning: false,
  highlights: false,
  translation: false,
};
const CHECKING_LAYERS: Layers = {
  vowels: true,
  translit: true,
  meaning: true,
  highlights: true,
  translation: true,
};

export interface WordView {
  readonly id: string;
  readonly text: string;
  readonly translit?: string;
  readonly meaning?: string;
  readonly highlights: readonly Highlight[];
  readonly isSelected: boolean;
  readonly followedByMaqef: boolean;
  readonly endsVerse: boolean;
}

export interface WordDetail {
  readonly text: string;
  readonly translit: string;
  readonly meaning?: string;
  readonly parts: readonly { text: string; translit: string; role: string; description: string }[];
  /** Dictionary form and root, for a verb. */
  readonly dictionary?: { hebrew: string; root?: string; glossEn?: string };
  readonly observations: readonly string[];
}

interface State {
  readonly mode: ReadingMode;
  readonly layers: Layers;
  readonly selectedId: string | null;
}

function detailOf(
  word: PassageWord,
  highlights: readonly Highlight[],
  note: string | undefined,
): WordDetail {
  const main = [...word.parts].reverse().find((part) => roleOf(part) !== "sufixo");
  const isVerb = main !== undefined && roleOf(main) === "verbo";
  return {
    text: word.text,
    translit: word.translit,
    meaning: word.meaning,
    parts: word.parts.map((part) => ({
      text: part.text,
      translit: part.translit,
      role: ROLE_LABELS[roleOf(part)],
      description: describePart(part),
    })),
    dictionary: word.lemmaHebrew
      ? {
          hebrew: word.lemmaHebrew,
          root: isVerb ? rootLetters(word.lemmaHebrew) : undefined,
          glossEn: word.glossEn,
        }
      : undefined,
    observations: [...(note ? [note] : []), ...highlights.map((highlight) => highlight.hint)],
  };
}

interface WordPlace {
  readonly passageId: string;
  readonly verse: number;
  readonly index: number;
}

function noteOf(notes: readonly ReadingNote[], place: WordPlace): string | undefined {
  return notes.find(
    (n) =>
      n.passageId === place.passageId && n.verse === place.verse && n.wordIndex === place.index,
  )?.note;
}

/** The detail of the chosen word, found by walking the passage. */
function findSelected(
  passage: Passage,
  notes: readonly ReadingNote[],
  selectedId: string | null,
): WordDetail | undefined {
  if (selectedId === null) return undefined;
  for (const verse of passage.verses) {
    const items = readingWords(verse);
    const index = items.findIndex(({ word }) => word.id === selectedId);
    if (index >= 0) {
      const { word, followedByMaqef } = items[index];
      return detailOf(
        word,
        highlightsOf(word, followedByMaqef),
        noteOf(notes, { passageId: passage.id, verse: verse.number, index }),
      );
    }
  }
  return undefined;
}

function viewOf(item: ReadingWord, state: State): WordView {
  const { word, followedByMaqef, endsVerse } = item;
  return {
    id: word.id,
    text: state.layers.vowels ? word.text : stripPoints(word.text),
    translit: state.layers.translit ? word.translit : undefined,
    meaning: state.layers.meaning ? word.meaning : undefined,
    highlights: state.layers.highlights ? highlightsOf(word, followedByMaqef) : [],
    isSelected: state.mode === "check" && state.selectedId === word.id,
    followedByMaqef,
    endsVerse,
  };
}

type SetState = (next: State) => void;

function actionsOf(state: State, setState: SetState, translation: string | undefined) {
  const isChecking = state.mode === "check";
  return {
    toggleLayer: (layer: LayerId) => {
      if (isChecking || layer === "vowels")
        setState({ ...state, layers: { ...state.layers, [layer]: !state.layers[layer] } });
    },
    selectWord: (id: string) => {
      if (isChecking) setState({ ...state, selectedId: state.selectedId === id ? null : id });
    },
    startChecking: () =>
      setState({
        mode: "check",
        layers: { ...CHECKING_LAYERS, translation: translation !== undefined },
        selectedId: null,
      }),
    backToReading: () => setState({ mode: "read", layers: READING_LAYERS, selectedId: null }),
  };
}

/** The reading screen: layers, the mode "read first, then check" and the panel of the chosen word. */
export function useReadingViewModel(
  passage: Passage,
  notes: readonly ReadingNote[],
  translation?: string,
) {
  const [state, setState] = useState<State>({
    mode: "read",
    layers: READING_LAYERS,
    selectedId: null,
  });
  return {
    title: passage.title,
    mode: state.mode,
    layers: state.layers,
    verses: passage.verses.map((verse) => ({
      reference: verse.reference,
      words: readingWords(verse).map((item) => viewOf(item, state)),
    })),
    selected: state.mode === "check" ? findSelected(passage, notes, state.selectedId) : undefined,
    translation: state.layers.translation ? translation : undefined,
    hasTranslation: translation !== undefined,
    ...actionsOf(state, setState, translation),
  };
}
