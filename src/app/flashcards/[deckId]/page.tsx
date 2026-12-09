import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CURRICULUM } from "@/content/curriculum";
import { DECKS, findDeck } from "@/content/decks";
import { findModuleOfDeck, isDraft } from "@/features/curriculum/model/curriculumQueries";
import { StudyScreen } from "@/features/flashcards/view/StudyScreen";
import { DraftNotice } from "@/shared/components/DraftNotice";

// Static export: every deck page is generated at build time; unknown ids are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return DECKS.map((deck) => ({ deckId: deck.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/flashcards/[deckId]">): Promise<Metadata> {
  const { deckId } = await params;
  return { title: findDeck(deckId)?.title ?? "Flash cards" };
}

export default async function StudyDeckPage({ params }: PageProps<"/flashcards/[deckId]">) {
  const { deckId } = await params;
  const deck = findDeck(deckId);
  if (!deck) notFound();
  const courseModule = findModuleOfDeck(CURRICULUM, deckId);
  return (
    <div className="space-y-6">
      {courseModule && isDraft(courseModule) && <DraftNotice />}
      <StudyScreen deck={deck} />
    </div>
  );
}
