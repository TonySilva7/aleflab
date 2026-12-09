import type { Metadata } from "next";
import { LESSON_QUIZ } from "@/content/quiz/lessonQuiz";
import { QuizScreen } from "@/features/quiz/view/QuizScreen";

export const metadata: Metadata = { title: "Quiz" };

export default function QuizPage() {
  return <QuizScreen quiz={LESSON_QUIZ} />;
}
