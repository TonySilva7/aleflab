import { WordVisual } from "@/shared/components/WordVisual";
import { MixedText } from "@/shared/components/MixedText";
import type { Answer } from "../model/Answer";
import type { Question } from "../model/Question";
import { CountVowelsQuestionView } from "./CountVowelsQuestionView";
import { focusOnMount } from "./focusOnMount";
import { McqQuestionView } from "./McqQuestionView";
import { SplitQuestionView } from "./SplitQuestionView";
import { TrueFalseQuestionView } from "./TrueFalseQuestionView";

interface QuestionViewProps {
  question: Question;
  given: Answer | undefined;
  onSubmit: (answer: Answer) => void;
}

function Heading({ question, id }: { question: Question; id: string }) {
  const text = (() => {
    switch (question.type) {
      case "mcq":
      case "tf":
        return <MixedText>{question.prompt}</MixedText>;
      case "split":
        return "Divida a palavra em sílabas.";
      case "count-vowels":
        return "Quantas vogais tem esta palavra?";
    }
  })();
  // Takes focus when a new question appears, so keyboard and screen reader users start here.
  return (
    <h2 id={id} ref={focusOnMount} tabIndex={-1} className="font-hand text-xl outline-none">
      {text}
    </h2>
  );
}

function Controls({
  question,
  given,
  onSubmit,
  headingId,
}: QuestionViewProps & { headingId: string }) {
  switch (question.type) {
    case "mcq":
      return (
        <McqQuestionView
          question={question}
          headingId={headingId}
          given={given}
          onSubmit={onSubmit}
        />
      );
    case "tf":
      return (
        <TrueFalseQuestionView
          question={question}
          headingId={headingId}
          given={given}
          onSubmit={onSubmit}
        />
      );
    case "split":
      return <SplitQuestionView question={question} given={given} onSubmit={onSubmit} />;
    case "count-vowels":
      return (
        <CountVowelsQuestionView
          question={question}
          headingId={headingId}
          given={given}
          onSubmit={onSubmit}
        />
      );
  }
}

export function QuestionView(props: QuestionViewProps) {
  const headingId = `question-${props.question.id}`;
  return (
    <section aria-labelledby={headingId} className="space-y-4">
      <Heading question={props.question} id={headingId} />
      {props.question.type === "mcq" && props.question.visual?.show === "prompt" && (
        <div className="flex justify-center">
          <WordVisual code={props.question.visual.code} size="lg" className="size-28 p-4" />
        </div>
      )}
      <Controls {...props} headingId={headingId} />
    </section>
  );
}
