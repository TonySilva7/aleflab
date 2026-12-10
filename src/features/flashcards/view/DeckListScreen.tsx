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
      className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-18px_rgb(0_0_0/0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
    >
      <span
        aria-hidden="true"
        className={`flex size-11 items-center justify-center rounded-2xl text-lg font-semibold text-tone-ink ${accent.tint}`}
      >
        {summary.total}
      </span>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold tracking-tight">{deck.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{deck.description}</p>
      </div>
      {summary.total === 0 ? (
        <p className="mt-auto text-sm text-muted-foreground">Nenhum cartão ainda</p>
      ) : (
        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span
            className={
              summary.reviewCount > 0
                ? `rounded-full px-3 py-0.5 font-medium text-tone-ink ${accent.tint}`
                : undefined
            }
          >
            {summary.reviewCount} para revisar
          </span>
          <span>{summary.newCount} novos</span>
          <span>{summary.total} cartões</span>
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
