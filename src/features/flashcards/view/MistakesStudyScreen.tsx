"use client";

import Link from "next/link";
import { ClientOnly } from "@/shared/components/ClientOnly";
import { buttonVariants } from "@/shared/ui/button";
import { useMistakesDeckViewModel } from "../viewmodel/useMistakesDeckViewModel";
import { StudySession } from "./StudySession";

function MistakesStudy() {
  const deck = useMistakesDeckViewModel();
  if (deck.cards.length > 0) return <StudySession deck={deck} />;
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">{deck.title}</h1>
      <p className="text-muted-foreground">
        Você ainda não tem erros guardados. Faça o quiz: as perguntas que você errar viram cartões
        aqui.
      </p>
      <Link href="/quiz" className={buttonVariants()}>
        Fazer o quiz
      </Link>
    </section>
  );
}

/** Waits for the browser, because the saved mistakes only exist there. */
export function MistakesStudyScreen() {
  return (
    <ClientOnly
      fallback={
        <p role="status" className="text-muted-foreground">
          Carregando o baralho…
        </p>
      }
    >
      <MistakesStudy />
    </ClientOnly>
  );
}
