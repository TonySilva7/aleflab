"use client";

import Link from "next/link";
import { ClientOnly } from "@/shared/components/ClientOnly";
import type { Deck } from "../model/Card";
import { useDeckListViewModel } from "../viewmodel/useDeckListViewModel";

function DeckList({ decks }: { decks: readonly Deck[] }) {
  const items = useDeckListViewModel(decks);
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map(({ deck, summary }) => (
        <li key={deck.id}>
          <Link
            href={`/flashcards/${deck.id}`}
            className="block h-full space-y-2 rounded-xl border border-border p-5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <h2 className="text-lg font-semibold">{deck.title}</h2>
            <p className="text-sm text-muted-foreground">{deck.description}</p>
            <p className="text-sm">
              {summary.total === 0
                ? "Nenhum cartão ainda"
                : `${summary.reviewCount} para revisar · ${summary.newCount} novos · ${summary.total} cartões`}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function DeckListScreen({ decks }: { decks: readonly Deck[] }) {
  return (
    <ClientOnly
      fallback={
        <p role="status" className="text-muted-foreground">
          Carregando os baralhos…
        </p>
      }
    >
      <DeckList decks={decks} />
    </ClientOnly>
  );
}
