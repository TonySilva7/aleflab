import Link from "next/link";
import { CURRICULUM } from "@/content/curriculum";
import { Trail } from "@/features/curriculum/view/Trail";
import { buttonVariants } from "@/shared/ui/button";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">AlefLab</h1>
        <p className="text-lg text-muted-foreground">
          Aprenda o hebraico da Bíblia, passo a passo, em 4 níveis. Você pode começar por onde
          quiser.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/flashcards" className={buttonVariants({ size: "lg" })}>
            Estudar com flash cards
          </Link>
          <Link href="/quiz" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Fazer um quiz
          </Link>
        </div>
      </section>
      <Trail curriculum={CURRICULUM} />
    </div>
  );
}
