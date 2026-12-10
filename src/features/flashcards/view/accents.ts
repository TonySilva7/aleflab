/**
 * The soft tones of the cards. Class names are written out in full so that Tailwind finds them.
 * `tint` is the tone as a small pill or dot; `wash` is the same tone fading out, for the back of a card.
 */
export interface Accent {
  readonly wash: string;
  readonly tint: string;
}

export const ACCENTS: readonly Accent[] = [
  { wash: "from-tone-sage/55 to-card", tint: "bg-tone-sage" },
  { wash: "from-tone-peach/55 to-card", tint: "bg-tone-peach" },
  { wash: "from-tone-straw/55 to-card", tint: "bg-tone-straw" },
  { wash: "from-tone-clay/55 to-card", tint: "bg-tone-clay" },
  { wash: "from-tone-cotton/55 to-card", tint: "bg-tone-cotton" },
];

/** Word cards are sage and question cards are peach, so a learner can tell them apart at a glance. */
export const CARD_ACCENT: Readonly<Record<"vocab" | "concept", Accent>> = {
  vocab: ACCENTS[0],
  concept: ACCENTS[1],
};

export const CARD_LABEL: Readonly<Record<"vocab" | "concept", string>> = {
  vocab: "Palavra",
  concept: "Pergunta",
};

export const BACK_LABEL = "Resposta";

export function accentAt(index: number): Accent {
  return ACCENTS[index % ACCENTS.length];
}
