import type { Card } from "@/features/flashcards/model/Card";
import { MISTAKES_DECK_ID } from "@/features/flashcards/model/mistakesDeck";
import { correctAnswerOf, promptOf } from "./questionBehavior";
import { wrongResults, type QuizSession } from "./QuizSession";

function endWithPunctuation(text: string): string {
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

/**
 * One flashcard per wrong answer. The id comes from the question, so answering the
 * same question wrong again never creates a second card.
 */
export function buildMistakeCards(session: QuizSession): readonly Card[] {
  return wrongResults(session).map(({ question }) => ({
    id: `mistake-${question.id}`,
    deckId: MISTAKES_DECK_ID,
    kind: "concept",
    front:
      question.type === "mcq" && question.cardPrompt ? question.cardPrompt : promptOf(question),
    back: `${endWithPunctuation(correctAnswerOf(question))} ${question.explanation}`,
    ...(question.type === "mcq" && question.visual ? { visual: question.visual.code } : {}),
  }));
}
