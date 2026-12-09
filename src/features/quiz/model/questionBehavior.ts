import { syllableBreaks } from "@/features/hebrew/model/syllableBreaks";
import type { Answer } from "./Answer";
import type { Question } from "./Question";

function sameBreaks(first: readonly number[], second: readonly number[]): boolean {
  const sortedFirst = [...first].sort((a, b) => a - b);
  return (
    sortedFirst.length === second.length &&
    sortedFirst.every((value, index) => value === second[index])
  );
}

/** Whether the answer is right. An answer of the wrong type is never right. */
export function isCorrect(question: Question, answer: Answer): boolean {
  switch (question.type) {
    case "mcq":
      return answer.type === "mcq" && answer.choice === question.answer;
    case "tf":
      return answer.type === "tf" && answer.value === question.answer;
    case "split":
      return (
        answer.type === "split" && sameBreaks(answer.cuts, syllableBreaks(question.word.syllables))
      );
    case "count-vowels":
      return answer.type === "count-vowels" && answer.count === question.answer;
  }
}

/** The question as a sentence, also used as the front of a "Meus erros" card. */
export function promptOf(question: Question): string {
  switch (question.type) {
    case "mcq":
    case "tf":
      return question.prompt;
    case "split":
      return `Divida a palavra ${question.word.hebrew} em sílabas.`;
    case "count-vowels":
      return `Quantas vogais tem a palavra ${question.word.hebrew}?`;
  }
}

/** The right answer in words, for feedback and for the back of a "Meus erros" card. */
export function correctAnswerOf(question: Question): string {
  switch (question.type) {
    case "mcq":
      return question.options[question.answer];
    case "tf":
      return question.answer ? "Verdadeiro" : "Falso";
    case "split": {
      const syllables = question.word.syllables;
      return `${syllables.map((syllable) => syllable.translit).join("·")} (${syllables.map((syllable) => syllable.kind).join(" + ")})`;
    }
    case "count-vowels":
      return String(question.answer);
  }
}
