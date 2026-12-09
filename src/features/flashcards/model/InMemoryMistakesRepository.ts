import type { Card } from "./Card";
import type { MistakesRepository } from "./MistakesRepository";
import type { SaveResult } from "@/features/progress/model/ProgressRepository";

/** Reference implementation; also the test double for ViewModels. */
export class InMemoryMistakesRepository implements MistakesRepository {
  private cards: readonly Card[] = [];

  load(): readonly Card[] {
    return this.cards;
  }

  save(cards: readonly Card[]): SaveResult {
    this.cards = cards;
    return { ok: true };
  }
}
