import type { SyllabifiedWord, Word } from "@/features/hebrew/model/Word";

interface QuestionBase {
  readonly id: string;
  readonly explanation: string;
}

/** A picture of the word (a name in public/emoji). Shown with the question or only after the answer. */
export interface QuestionVisual {
  readonly code: string;
  readonly show: "prompt" | "feedback";
}

export interface McqQuestion extends QuestionBase {
  readonly type: "mcq";
  readonly prompt: string;
  readonly visual?: QuestionVisual;
  /** The question as a flashcard of "Meus erros", when the prompt only makes sense with the picture. */
  readonly cardPrompt?: string;
  readonly options: readonly string[];
  /** Index of the correct option. */
  readonly answer: number;
}

export interface TrueFalseQuestion extends QuestionBase {
  readonly type: "tf";
  readonly prompt: string;
  readonly answer: boolean;
}

/** The learner marks where the syllables of a word end. */
export interface SplitQuestion extends QuestionBase {
  readonly type: "split";
  readonly word: SyllabifiedWord;
}

export interface CountVowelsQuestion extends QuestionBase {
  readonly type: "count-vowels";
  readonly word: Word;
  readonly answer: number;
}

export type Question = McqQuestion | TrueFalseQuestion | SplitQuestion | CountVowelsQuestion;

export interface Quiz {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly questions: readonly Question[];
}
