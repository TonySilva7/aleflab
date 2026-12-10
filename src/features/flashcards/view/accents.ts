/**
 * The colors of the cards. Class names are written out in full so that Tailwind finds them.
 * `solid` is a soft filled surface with dark warm text; `edge` is the chunky bottom border.
 */
export interface Accent {
  readonly solid: string;
  readonly edge: string;
  readonly frontEdge: string;
  readonly tint: string;
}

export const ACCENTS: readonly Accent[] = [
  {
    solid: "bg-tone-sage text-tone-ink border-tone-sage-edge",
    edge: "border-b-tone-sage-edge",
    frontEdge: "border-b-tone-sage",
    tint: "bg-tone-sage",
  },
  {
    solid: "bg-tone-peach text-tone-ink border-tone-peach-edge",
    edge: "border-b-tone-peach-edge",
    frontEdge: "border-b-tone-peach",
    tint: "bg-tone-peach",
  },
  {
    solid: "bg-tone-straw text-tone-ink border-tone-straw-edge",
    edge: "border-b-tone-straw-edge",
    frontEdge: "border-b-tone-straw",
    tint: "bg-tone-straw",
  },
  {
    solid: "bg-tone-clay text-tone-ink border-tone-clay-edge",
    edge: "border-b-tone-clay-edge",
    frontEdge: "border-b-tone-clay",
    tint: "bg-tone-clay",
  },
  {
    solid: "bg-tone-cotton text-tone-ink border-tone-cotton-edge",
    edge: "border-b-tone-cotton-edge",
    frontEdge: "border-b-tone-cotton",
    tint: "bg-tone-cotton",
  },
];

/** Word cards are sage and question cards are peach, so a learner can tell them apart at a glance. */
export const CARD_ACCENT: Readonly<Record<"vocab" | "concept", Accent>> = {
  vocab: ACCENTS[0],
  concept: ACCENTS[1],
};

export function accentAt(index: number): Accent {
  return ACCENTS[index % ACCENTS.length];
}
