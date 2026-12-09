import { describe, expect, it } from "vitest";
import { EMPTY_PROGRESS } from "@/features/progress/model/ProgressSnapshot";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { leitnerScheduler } from "./LeitnerScheduler";
import { reviewCard } from "./reviewCard";

const NOW = new Date(2026, 0, 10, 9, 0);

describe("reviewCard", () => {
  it("starts a never-studied card in box 1 before applying the rating", () => {
    const result = reviewCard({
      snapshot: EMPTY_PROGRESS,
      cardId: "a",
      rating: "good",
      now: NOW,
      scheduler: leitnerScheduler,
    });

    expect(result.cards.a).toMatchObject({ box: 2, right: 1, wrong: 0 });
  });

  it("builds on the stored progress of a studied card", () => {
    const snapshot = aSnapshotOf(aCardProgress({ cardId: "a", box: 3, right: 4 }));

    const result = reviewCard({
      snapshot,
      cardId: "a",
      rating: "again",
      now: NOW,
      scheduler: leitnerScheduler,
    });

    expect(result.cards.a).toMatchObject({ box: 1, right: 4, wrong: 1 });
  });

  it("does not change the original snapshot", () => {
    reviewCard({
      snapshot: EMPTY_PROGRESS,
      cardId: "a",
      rating: "easy",
      now: NOW,
      scheduler: leitnerScheduler,
    });

    expect(EMPTY_PROGRESS.cards).toEqual({});
  });
});
