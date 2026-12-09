import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CURRICULUM } from "@/content/curriculum";
import { findQuiz, QUIZZES } from "@/content/quiz";
import { findModuleOfQuiz, isDraft } from "@/features/curriculum/model/curriculumQueries";
import { QuizScreen } from "@/features/quiz/view/QuizScreen";
import { DraftNotice } from "@/shared/components/DraftNotice";

// Static export: every quiz page is generated at build time; unknown ids are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return QUIZZES.map((quiz) => ({ quizId: quiz.id }));
}

export async function generateMetadata({ params }: PageProps<"/quiz/[quizId]">): Promise<Metadata> {
  const { quizId } = await params;
  return { title: findQuiz(quizId)?.title ?? "Quiz" };
}

export default async function QuizPage({ params }: PageProps<"/quiz/[quizId]">) {
  const { quizId } = await params;
  const quiz = findQuiz(quizId);
  if (!quiz) notFound();
  const courseModule = findModuleOfQuiz(CURRICULUM, quizId);
  return (
    <div className="space-y-6">
      {courseModule && isDraft(courseModule) && <DraftNotice />}
      <QuizScreen quiz={quiz} />
    </div>
  );
}
