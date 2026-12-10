/**
 * The colors of the cards. Class names are written out in full so that Tailwind finds them.
 * `solid` is a filled surface with white text; `edge` is the chunky bottom border.
 */
export interface Accent {
  readonly solid: string;
  readonly edge: string;
  readonly frontEdge: string;
  readonly tint: string;
}

export const ACCENTS: readonly Accent[] = [
  {
    solid: "bg-duo-green text-white border-duo-green-edge",
    edge: "border-b-duo-green-edge",
    frontEdge: "border-b-duo-green",
    tint: "bg-duo-green",
  },
  {
    solid: "bg-duo-blue text-white border-duo-blue-edge",
    edge: "border-b-duo-blue-edge",
    frontEdge: "border-b-duo-blue",
    tint: "bg-duo-blue",
  },
  {
    solid: "bg-duo-orange text-white border-duo-orange-edge",
    edge: "border-b-duo-orange-edge",
    frontEdge: "border-b-duo-orange",
    tint: "bg-duo-orange",
  },
  {
    solid: "bg-duo-purple text-white border-duo-purple-edge",
    edge: "border-b-duo-purple-edge",
    frontEdge: "border-b-duo-purple",
    tint: "bg-duo-purple",
  },
  {
    solid: "bg-duo-red text-white border-duo-red-edge",
    edge: "border-b-duo-red-edge",
    frontEdge: "border-b-duo-red",
    tint: "bg-duo-red",
  },
];

/** Word cards are blue and question cards are purple, so a learner can tell them apart at a glance. */
export const CARD_ACCENT: Readonly<Record<"vocab" | "concept", Accent>> = {
  vocab: ACCENTS[1],
  concept: ACCENTS[3],
};

export function accentAt(index: number): Accent {
  return ACCENTS[index % ACCENTS.length];
}
