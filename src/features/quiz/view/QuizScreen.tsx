"use client";

import { ClientOnly } from "@/shared/components/ClientOnly";
import type { Quiz } from "../model/Question";
import { QuizPlayer } from "./QuizPlayer";

/** Waits for the browser, because the saved mistakes only exist there. */
export function QuizScreen({ quiz }: { quiz: Quiz }) {
  return (
    <ClientOnly
      fallback={
        <p role="status" className="text-muted-foreground">
          Carregando o quiz…
        </p>
      }
    >
      <QuizPlayer quiz={quiz} />
    </ClientOnly>
  );
}
