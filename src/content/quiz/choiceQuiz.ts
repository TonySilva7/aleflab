import type { McqQuestion, Quiz, QuestionVisual } from "@/features/quiz/model/Question";

export interface ChoiceItem {
  readonly id: string;
  readonly prompt: string;
  readonly answer: string;
  readonly explanation: string;
  /** Wrong options to draw from for this question only; by default, the answers of the whole set. */
  readonly candidates?: readonly string[];
  /** A picture of the word, and when to show it. */
  readonly visual?: QuestionVisual;
  /** The flashcard version of the question, for "Meus erros". */
  readonly cardPrompt?: string;
}

interface QuizDescription {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  /** Keeps question ids unique across quizzes: they name the cards of "Meus erros". */
  readonly idPrefix: string;
}

const OPTIONS_PER_QUESTION = 4;

/** Wrong options come from the other answers of the same set, so they are real, never invented. */
function distractorsFor(answer: string, pool: readonly string[], startAt: number): readonly string[] {
  const others = pool.filter((candidate) => candidate !== answer);
  const shift = others.length === 0 ? 0 : startAt % others.length;
  const rotated = [...others.slice(shift), ...others.slice(0, shift)];
  // Every other candidate first, so the wrong options are spread across the set.
  const spread = [...rotated.filter((_, index) => index % 2 === 0), ...rotated.filter((_, index) => index % 2 === 1)];
  return spread.slice(0, OPTIONS_PER_QUESTION - 1);
}

interface Position {
  readonly index: number;
  readonly pool: readonly string[];
  readonly idPrefix: string;
}

function questionFor(item: ChoiceItem, { index, pool, idPrefix }: Position): McqQuestion {
  const wrong = distractorsFor(item.answer, item.candidates ?? pool, index * 3);
  const answerIndex = index % (wrong.length + 1);
  const options = [...wrong.slice(0, answerIndex), item.answer, ...wrong.slice(answerIndex)];
  return { type: "mcq", id: `${idPrefix}-${item.id}`, prompt: item.prompt, options, answer: answerIndex, explanation: item.explanation, ...(item.visual ? { visual: item.visual } : {}), ...(item.cardPrompt ? { cardPrompt: item.cardPrompt } : {}) };
}

/**
 * A multiple choice quiz built from a data set. `extraWrongOptions` are real answers from related
 * sets that may only appear as wrong options. The position of the right answer rotates from
 * question to question, and the quiz is the same every time it is built.
 */
export function buildChoiceQuiz(
  description: QuizDescription,
  items: readonly ChoiceItem[],
  extraWrongOptions: readonly string[] = [],
): Quiz {
  const pool = [...new Set([...items.map((item) => item.answer), ...extraWrongOptions])];
  return {
    id: description.id,
    title: description.title,
    description: description.description,
    questions: items.map((item, index) => questionFor(item, { index, pool, idPrefix: description.idPrefix })),
  };
}
