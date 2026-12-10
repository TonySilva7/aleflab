/**
 * The soft tones of the cards. Class names are written out in full so that Tailwind finds them.
 * `solid` is a filled surface with dark warm text; `tint` is the same tone as a small pill or dot.
 */
export interface Accent {
  readonly solid: string;
  readonly tint: string;
}

export const ACCENTS: readonly Accent[] = [
  { solid: "bg-tone-sage text-tone-ink", tint: "bg-tone-sage" },
  { solid: "bg-tone-peach text-tone-ink", tint: "bg-tone-peach" },
  { solid: "bg-tone-straw text-tone-ink", tint: "bg-tone-straw" },
  { solid: "bg-tone-clay text-tone-ink", tint: "bg-tone-clay" },
  { solid: "bg-tone-cotton text-tone-ink", tint: "bg-tone-cotton" },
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

export function accentAt(index: number): Accent {
  return ACCENTS[index % ACCENTS.length];
}
