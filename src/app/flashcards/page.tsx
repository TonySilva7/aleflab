import type { Metadata } from "next";
import { DECK_GROUPS } from "@/content/deckGroups";
import { DeckListScreen } from "@/features/flashcards/view/DeckListScreen";

export const metadata: Metadata = { title: "Flash cards" };

export default function FlashcardsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Flash cards</h1>
      <p className="text-muted-foreground">
        Escolha um baralho. Os cartões voltam para revisão em intervalos crescentes.
      </p>
      <DeckListScreen groups={DECK_GROUPS} />
    </section>
  );
}
