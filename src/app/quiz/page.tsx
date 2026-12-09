import type { Metadata } from "next";
import { QUIZ_ENTRIES } from "@/content/quiz/entries";
import { QuizList } from "@/features/quiz/view/QuizList";

export const metadata: Metadata = { title: "Quizzes" };

export default function QuizzesPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Quizzes</h1>
      <p className="text-muted-foreground">
        Teste o que você aprendeu. As perguntas que você errar viram cartões no baralho Meus erros.
      </p>
      <QuizList entries={QUIZ_ENTRIES} />
    </section>
  );
}
