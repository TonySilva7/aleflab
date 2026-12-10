import { TONES, type Tone } from "@/shared/ui/tones";

/** Word cards are sage and question cards are peach, so a learner can tell them apart at a glance. */
export const CARD_ACCENT: Readonly<Record<"vocab" | "concept", Tone>> = {
  vocab: TONES[0],
  concept: TONES[1],
};

export const CARD_LABEL: Readonly<Record<"vocab" | "concept", string>> = {
  vocab: "Palavra",
  concept: "Pergunta",
};

export const BACK_LABEL = "Resposta";
