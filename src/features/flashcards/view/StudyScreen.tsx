"use client";

import { ClientOnly } from "@/shared/components/ClientOnly";
import type { Deck } from "../model/Card";
import { StudySession } from "./StudySession";

/** Waits for the browser, because the saved progress only exists there. */
export function StudyScreen({ deck }: { deck: Deck }) {
  return (
    <ClientOnly
      fallback={
        <p role="status" className="text-muted-foreground">
          Carregando o baralho…
        </p>
      }
    >
      <StudySession deck={deck} />
    </ClientOnly>
  );
}
