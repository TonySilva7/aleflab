"use client";

import Link from "next/link";
import { ClientOnly } from "@/shared/components/ClientOnly";
import { DraftBadge } from "@/shared/components/DraftNotice";
import { accentAt, type Accent } from "./accents";
import type { DeckGroup } from "../model/DeckGroup";
import { useDeckListViewModel, type DeckListItem } from "../viewmodel/useDeckListViewModel";

function DeckCard({ deck, summary, accent }: DeckListItem & { accent: Accent }) {
  return (
    <Link
      href={`/flashcards/${deck.id}`}
      className={`block h-full space-y-3 rounded-3xl border-2 border-b-8 border-border bg-card p-5 shadow-sm transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none ${accent.edge}`}
    >
      <h3 className="text-lg font-bold">{deck.title}</h3>
      <p className="text-sm text-muted-foreground">{deck.description}</p>
      {summary.total === 0 ? (
        <p className="text-sm">Nenhum cartão ainda</p>
      ) : (
        <p className="flex flex-wrap gap-2 text-sm font-semibold">
          <span className={`rounded-full px-3 py-1 text-tone-ink ${accent.tint}`}>
            {summary.reviewCount} para revisar
          </span>
          <span className="rounded-full bg-muted px-3 py-1">{summary.newCount} novos</span>
          <span className="rounded-full bg-muted px-3 py-1">{summary.total} cartões</span>
        </p>
      )}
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
            {section.items.map((item, index) => (
              <li key={item.deck.id}>
                <DeckCard {...item} accent={accentAt(index)} />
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
