"use client";

import Link from "next/link";
import { MixedText } from "@/shared/components/MixedText";
import type { GlossaryTerm } from "../model/GlossaryTerm";
import { useGlossaryViewModel } from "../viewmodel/useGlossaryViewModel";

export function GlossaryScreen({ terms }: { terms: readonly GlossaryTerm[] }) {
  const { query, setQuery, found, total } = useGlossaryViewModel(terms);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="glossary-search" className="font-medium">
          Procurar um termo
        </label>
        <input
          id="glossary-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Por exemplo: dagesh"
          className="w-full rounded-lg border border-border bg-background p-3"
        />
        <p role="status" className="text-sm text-muted-foreground">
          {found.length === total ? `${total} termos` : `${found.length} de ${total} termos`}
        </p>
      </div>
      {found.length === 0 ? (
        <p>Nenhum termo encontrado. Tente outra palavra.</p>
      ) : (
        <dl className="space-y-5">
          {found.map((term) => (
            <div key={term.id} className="space-y-1 border-b border-border pb-4">
              <dt className="text-lg font-semibold">{term.term}</dt>
              <dd className="leading-relaxed">
                <MixedText>{term.definition}</MixedText>
              </dd>
              <dd>
                <Link
                  href={`/modulos/${term.moduleId}`}
                  className="text-sm underline underline-offset-2"
                >
                  Ver o módulo
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
