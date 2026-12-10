import type { Metadata } from "next";
import { CURRICULUM } from "@/content/curriculum";
import { DECKS } from "@/content/decks";
import { ProgressScreen } from "@/features/progress/view/ProgressScreen";

export const metadata: Metadata = { title: "Meu progresso" };

export default function ProgressPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Meu progresso</h1>
      <p className="text-muted-foreground">
        Tudo fica guardado só neste navegador. Nada é enviado para fora.
      </p>
      <ProgressScreen curriculum={CURRICULUM} decks={DECKS} />
    </section>
  );
}
