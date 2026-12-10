import { BEGADKEFAT_IDS, begadkefatAudio, type BegadkefatId, type BegadkefatVariant } from "../audio/audioClips";
import { LETTERS } from "./alphabet";

// Revisado por uma pessoa (D-071) for the structure; the way each sound is written (gh, dh, th) is
// the one of the recordings and is listed in docs/content-todo.md to be checked with them.
const DAGESH = String.fromCodePoint(0x05bc);

/** How each of the six letters is written in the simple convention, hard and soft. */
const WRITTEN: Readonly<Record<BegadkefatId, { hard: string; soft: string }>> = {
  bet: { hard: "b", soft: "v" },
  gimel: { hard: "g", soft: "gh" },
  dalet: { hard: "d", soft: "dh" },
  kaf: { hard: "k", soft: "ch" },
  pe: { hard: "p", soft: "f" },
  tav: { hard: "t", soft: "th" },
};

export interface BegadkefatSound {
  readonly id: string;
  readonly letterId: BegadkefatId;
  readonly variant: BegadkefatVariant;
  /** The letter, with the dagesh when it is the hard sound. Built from code points. */
  readonly hebrew: string;
  readonly name: string;
  readonly written: string;
  /** Plain-language label: "com dagesh, som duro" or "sem dagesh, som suave". */
  readonly label: string;
  readonly audio: string;
}

export const BEGADKEFAT_SOUNDS: readonly BegadkefatSound[] = BEGADKEFAT_IDS.flatMap((letterId) => {
  const letter = LETTERS.find((candidate) => candidate.id === letterId);
  if (!letter) return [];
  return (["dagesh", "sem-dagesh"] as const).flatMap((variant): BegadkefatSound[] => {
    const audio = begadkefatAudio(letterId, variant);
    if (!audio) return [];
    const isHard = variant === "dagesh";
    return [
      {
        id: `${letterId}-${variant}`,
        letterId,
        variant,
        hebrew: isHard ? `${letter.letter}${DAGESH}` : letter.letter,
        name: letter.name,
        written: isHard ? WRITTEN[letterId].hard : WRITTEN[letterId].soft,
        label: isHard ? "com dagesh, som duro" : "sem dagesh, som suave",
        audio,
      },
    ];
  });
});
