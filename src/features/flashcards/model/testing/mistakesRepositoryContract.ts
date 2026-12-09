import { describe, expect, it } from "vitest";
import type { MistakesRepository } from "../MistakesRepository";
import { MISTAKES_DECK_ID } from "../mistakesDeck";
import { aCard } from "./builders";

const aMistakeCard = (id: string) => aCard({ id, deckId: MISTAKES_DECK_ID });

/** Behavior every MistakesRepository implementation must honor (Liskov). */
export function describeMistakesRepositoryContract(
  name: string,
  createRepository: () => MistakesRepository,
): void {
  describe(`${name} (MistakesRepository contract)`, () => {
    it("loads no cards when nothing was saved", () => {
      expect(createRepository().load()).toEqual([]);
    });

    it("loads what was saved, in order", () => {
      const repository = createRepository();
      const cards = [aMistakeCard("mistake-a"), aMistakeCard("mistake-b")];

      repository.save(cards);

      expect(repository.load()).toEqual(cards);
    });

    it("reports a successful save", () => {
      expect(createRepository().save([aMistakeCard("mistake-a")])).toEqual({ ok: true });
    });

    it("replaces the previous cards on save", () => {
      const repository = createRepository();
      repository.save([aMistakeCard("mistake-a")]);

      repository.save([aMistakeCard("mistake-b")]);

      expect(repository.load().map((card) => card.id)).toEqual(["mistake-b"]);
    });
  });
}
