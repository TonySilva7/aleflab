import type { Quiz } from "../model/Question";
import { useQuizViewModel } from "../viewmodel/useQuizViewModel";
import { FeedbackPanel } from "./FeedbackPanel";
import { QuestionView } from "./QuestionView";
import { QuizResults } from "./QuizResults";

export function QuizPlayer({ quiz }: { quiz: Quiz }) {
  const viewModel = useQuizViewModel(quiz);
  const { question, feedback } = viewModel;

  if (!question) {
    return (
      <QuizResults
        score={viewModel.score}
        wrongAnswers={viewModel.wrongAnswers}
        mistakesAdded={viewModel.mistakesAdded}
        hasSaveError={viewModel.hasSaveError}
        onRestart={viewModel.restart}
      />
    );
  }
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">{viewModel.quizTitle}</h1>
        <p className="text-sm text-muted-foreground">
          Pergunta {viewModel.position + 1} de {viewModel.total}
        </p>
      </header>
      <QuestionView
        key={question.id}
        question={question}
        given={feedback?.answer}
        onSubmit={viewModel.submit}
      />
      {feedback && (
        <FeedbackPanel
          isCorrect={feedback.isCorrect}
          correctAnswer={feedback.correctAnswer}
          explanation={feedback.explanation}
          visual={
            question.type === "mcq" && question.visual?.show === "feedback"
              ? question.visual.code
              : undefined
          }
          isLastQuestion={viewModel.isLastQuestion}
          onNext={viewModel.next}
        />
      )}
    </div>
  );
}
