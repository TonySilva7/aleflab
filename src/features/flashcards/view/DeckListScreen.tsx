"use client";

import Link from "next/link";
import { ClientOnly } from "@/shared/components/ClientOnly";
import { DraftBadge } from "@/shared/components/DraftNotice";
import type { DeckGroup } from "../model/DeckGroup";
import { useDeckListViewModel, type DeckListItem } from "../viewmodel/useDeckListViewModel";

function DeckCard({ deck, summary }: DeckListItem) {
  return (
    <Link
      href={`/flashcards/${deck.id}`}
      className="block h-full space-y-2 rounded-xl border border-border p-5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <h3 className="text-lg font-semibold">{deck.title}</h3>
      <p className="text-sm text-muted-foreground">{deck.description}</p>
      <p className="text-sm">
        {summary.total === 0
          ? "Nenhum cartão ainda"
          : `${summary.reviewCount} para revisar · ${summary.newCount} novos · ${summary.total} cartões`}
      </p>
    </Link>
  );
}

function DeckSections({ groups }: { groups: readonly DeckGroup[] }) {
  const sections = useDeckListViewModel(groups);
  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`decks-${section.id}`} className="space-y-3">
          <h2 id={`decks-${section.id}`} className="flex items-center gap-3 text-xl font-semibold">
            {section.title}
            {section.isDraft && <DraftBadge />}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {section.items.map((item) => (
              <li key={item.deck.id}>
                <DeckCard {...item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function DeckListScreen({ groups }: { groups: readonly DeckGroup[] }) {
  return (
    <ClientOnly
      fallback={
        <p role="status" className="text-muted-foreground">
          Carregando os baralhos…
        </p>
      }
    >
      <DeckSections groups={groups} />
    </ClientOnly>
  );
}
