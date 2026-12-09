import type { SaveResult } from "@/features/progress/model/ProgressRepository";
import type { Card } from "./Card";

/** Storage for the cards of the "Meus erros" deck, which only exist because of the quiz. */
export interface MistakesRepository {
  /** Never fails: missing or corrupted data yields no cards. */
  load(): readonly Card[];
  save(cards: readonly Card[]): SaveResult;
}
