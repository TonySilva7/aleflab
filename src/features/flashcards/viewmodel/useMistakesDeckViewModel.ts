import { useState } from "react";
import type { Deck } from "../model/Card";
import { buildMistakesDeck } from "../model/mistakesDeck";
import { useMistakesRepository } from "./MistakesRepositoryContext";

/** The "Meus erros" deck, read when the screen mounts; mount it in the browser only. */
export function useMistakesDeckViewModel(): Deck {
  const repository = useMistakesRepository();
  const [deck] = useState(() => buildMistakesDeck(repository.load()));
  return deck;
}
