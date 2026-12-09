/** Warns that the content was not reviewed by a person yet (decision D-031). */
export function DraftNotice() {
  return (
    <aside
      aria-label="Aviso de rascunho"
      className="rounded-lg border border-dashed border-border bg-muted p-3 text-sm"
    >
      <strong>Rascunho.</strong> Este conteúdo ainda não foi revisado por uma pessoa e pode ter
      erros.
    </aside>
  );
}

/** Short label for lists; the text means the same as the notice, so it never depends on color. */
export function DraftBadge() {
  return (
    <span className="rounded-full border border-dashed border-border px-2 py-0.5 text-xs">
      Rascunho
    </span>
  );
}
