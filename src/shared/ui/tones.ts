/**
 * The soft tones of the site (the "Tranquilidade" palette, see globals.css). Class names are
 * written out in full so that Tailwind finds them. `tint` is a tone as a pill, a dot or a badge;
 * `wash` is the same tone fading out, for the back of a card.
 */
export interface Tone {
  readonly wash: string;
  readonly tint: string;
}

export const TONES: readonly Tone[] = [
  { wash: "from-tone-sage/55 to-card", tint: "bg-tone-sage" },
  { wash: "from-tone-peach/55 to-card", tint: "bg-tone-peach" },
  { wash: "from-tone-straw/55 to-card", tint: "bg-tone-straw" },
  { wash: "from-tone-clay/55 to-card", tint: "bg-tone-clay" },
  { wash: "from-tone-cotton/55 to-card", tint: "bg-tone-cotton" },
];

/** A tone by position: items in a list take the tones in turn. */
export function toneAt(index: number): Tone {
  return TONES[index % TONES.length];
}
