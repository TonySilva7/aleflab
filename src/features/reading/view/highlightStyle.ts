import type { HighlightId } from "../model/highlights";

/** Each highlight has its own line style, so it never depends on color alone. */
export const HIGHLIGHT_STYLES: Readonly<Record<HighlightId, string>> = {
  artigo: "underline decoration-solid decoration-2 underline-offset-8",
  "objeto-direto": "underline decoration-double decoration-2 underline-offset-8",
  preposicao: "underline decoration-dotted decoration-2 underline-offset-8",
  conjuncao: "underline decoration-dashed decoration-2 underline-offset-8",
  gutural: "underline decoration-wavy decoration-2 underline-offset-8",
  "patach-furtivo": "overline decoration-solid decoration-2",
  "bet-dagesh": "bg-muted",
  "bet-sem-dagesh": "outline outline-1 outline-dashed outline-offset-2 outline-border",
  maqef: "border-b-4 border-double border-border",
};
