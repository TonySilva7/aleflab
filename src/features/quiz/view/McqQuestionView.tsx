import { useState } from "react";
import { MixedText } from "@/shared/components/MixedText";
import { Button } from "@/shared/ui/button";
import type { Answer } from "../model/Answer";
import type { McqQuestion } from "../model/Question";
import { AnswerMark } from "./AnswerMark";

interface McqQuestionViewProps {
  question: McqQuestion;
  headingId: string;
  /** The answer already given, once the question was answered. */
  given: Answer | undefined;
  onSubmit: (answer: Answer) => void;
}

interface OptionState {
  isAnswered: boolean;
  isCorrectAnswer: boolean;
  isChosen: boolean;
}

/** After the answer, the right option is tinted sage and a wrong choice clay; the text says it too. */
function optionClasses({ isAnswered, isCorrectAnswer, isChosen }: OptionState): string {
  if (isAnswered && isCorrectAnswer) return "border-tone-sage-edge bg-tone-sage/45";
  if (isAnswered && isChosen) return "border-tone-clay-edge bg-tone-clay/45";
  if (isAnswered) return "border-border bg-card opacity-70";
  return "border-border bg-card hover:bg-muted has-[:checked]:border-foreground/40 has-[:checked]:bg-muted";
}

export function McqQuestionView({ question, headingId, given, onSubmit }: McqQuestionViewProps) {
  const [choice, setChoice] = useState<number | null>(null);
  const chosen = given?.type === "mcq" ? given.choice : choice;
  const isAnswered = given !== undefined;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (choice !== null) onSubmit({ type: "mcq", choice });
      }}
      className="space-y-4"
    >
      <div role="radiogroup" aria-labelledby={headingId} className="space-y-2">
        {question.options.map((option, index) => (
          <label
            key={option}
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring motion-reduce:transition-none ${optionClasses(
              {
                isAnswered,
                isCorrectAnswer: index === question.answer,
                isChosen: index === chosen,
              },
            )}`}
          >
            <input
              type="radio"
              name={question.id}
              checked={chosen === index}
              disabled={isAnswered}
              onChange={() => setChoice(index)}
              className="mt-1"
            />
            <span className="font-hand text-lg">
              <MixedText>{option}</MixedText>
              {isAnswered && (
                <AnswerMark
                  isCorrectAnswer={index === question.answer}
                  isChosen={index === chosen}
                />
              )}
            </span>
          </label>
        ))}
      </div>
      {!isAnswered && (
        <Button type="submit" size="lg" disabled={choice === null}>
          Responder
        </Button>
      )}
    </form>
  );
}
