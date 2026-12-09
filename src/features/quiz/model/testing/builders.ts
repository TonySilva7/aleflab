import type { Syllable, SyllabifiedWord } from "@/features/hebrew/model/Word";
import type {
  CountVowelsQuestion,
  McqQuestion,
  Question,
  Quiz,
  SplitQuestion,
  TrueFalseQuestion,
} from "../Question";

// Hebrew written with escapes: these are placeholders for logic tests, not content.
const FIRST_SYLLABLE: Syllable = { text: "אָ", translit: "a", kind: "aberta" };
const SECOND_SYLLABLE: Syllable = { text: "בָג", translit: "bag", kind: "fechada" };

export function aSyllabifiedWord(): SyllabifiedWord {
  return {
    id: "word-1",
    hebrew: FIRST_SYLLABLE.text + SECOND_SYLLABLE.text,
    translit: "abag",
    syllables: [FIRST_SYLLABLE, SECOND_SYLLABLE],
  };
}

export function aMcq(overrides: Partial<McqQuestion> = {}): McqQuestion {
  return {
    type: "mcq",
    id: "mcq-1",
    prompt: "Which one?",
    options: ["A", "B", "C"],
    answer: 1,
    explanation: "Because B.",
    ...overrides,
  };
}

export function aTrueFalse(overrides: Partial<TrueFalseQuestion> = {}): TrueFalseQuestion {
  return {
    type: "tf",
    id: "tf-1",
    prompt: "Is it so?",
    answer: true,
    explanation: "Yes, it is.",
    ...overrides,
  };
}

export function aSplit(overrides: Partial<SplitQuestion> = {}): SplitQuestion {
  return {
    type: "split",
    id: "split-1",
    word: aSyllabifiedWord(),
    explanation: "a·bag.",
    ...overrides,
  };
}

export function aCountVowels(overrides: Partial<CountVowelsQuestion> = {}): CountVowelsQuestion {
  return {
    type: "count-vowels",
    id: "count-1",
    word: aSyllabifiedWord(),
    answer: 2,
    explanation: "Two vowels.",
    ...overrides,
  };
}

export function aQuiz(...questions: readonly Question[]): Quiz {
  return { id: "quiz-1", title: "Quiz", description: "A quiz", questions };
}
