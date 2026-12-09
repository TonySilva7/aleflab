import type { Metadata } from "next";
import { MistakesStudyScreen } from "@/features/flashcards/view/MistakesStudyScreen";

export const metadata: Metadata = { title: "Meus erros" };

export default function MistakesPage() {
  return <MistakesStudyScreen />;
}
