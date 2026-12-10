import { useState } from "react";
import { MixedText } from "@/shared/components/MixedText";
import { Button } from "@/shared/ui/button";
import type { Answer } from "../model/Answer";
import type { McqQuestion } from "../model/Question";
import { AnswerMark } from "./AnswerMark";
import { optionClasses } from "./optionClasses";

interface McqQuestionViewProps {
  question: McqQuestion;
  headingId: string;
  /** The answer already given, once the question was answered. */
  given: Answer | undefined;
  onSubmit: (answer: Answer) => void;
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
