import type { Metadata } from "next";
import { GLOSSARY_TERMS } from "@/content/glossary/terms";
import { GlossaryScreen } from "@/features/glossary/view/GlossaryScreen";
import { DraftNotice } from "@/shared/components/DraftNotice";

export const metadata: Metadata = { title: "Glossário" };

export default function GlossaryPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Glossário</h1>
      <p className="text-muted-foreground">Os termos do curso, explicados com palavras simples.</p>
      <DraftNotice />
      <GlossaryScreen terms={GLOSSARY_TERMS} />
    </section>
  );
}
