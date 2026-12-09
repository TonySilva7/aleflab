import { expect, it } from "vitest";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { summarizeDeck } from "./summarizeDeck";
import { aDeck, cardsNamed } from "./testing/builders";

const NOW = new Date(2026, 0, 10, 9, 0);

it("counts new cards, reviews that are due, and ignores reviews scheduled for later", () => {
  const snapshot = aSnapshotOf(
    aCardProgress({ cardId: "a", dueAt: new Date(2026, 0, 9).toISOString() }),
    aCardProgress({ cardId: "b", dueAt: new Date(2026, 0, 12).toISOString() }),
  );

  const summary = summarizeDeck(aDeck(...cardsNamed("a", "b", "c", "d")), snapshot, NOW);

  expect(summary).toEqual({ total: 4, newCount: 2, reviewCount: 1 });
});
