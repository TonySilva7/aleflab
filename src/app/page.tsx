import Link from "next/link";
import { buttonVariants } from "@/shared/ui/button";

export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">AlefLab</h1>
      <p className="text-muted-foreground">Site para estudar e praticar hebraico bíblico.</p>
      <Link href="/flashcards" className={buttonVariants({ size: "lg" })}>
        Estudar com flash cards
      </Link>
    </section>
  );
}
