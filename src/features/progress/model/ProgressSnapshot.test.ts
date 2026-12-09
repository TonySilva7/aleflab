import { describe, expect, it } from "vitest";
import { EMPTY_PROGRESS, findCardProgress, recordCardProgress } from "./ProgressSnapshot";
import { aCardProgress, aSnapshotOf } from "./testing/aCardProgress";

describe("findCardProgress", () => {
  it("returns undefined for a card that was never reviewed", () => {
    expect(findCardProgress(EMPTY_PROGRESS, "unknown")).toBeUndefined();
  });

  it("returns the stored progress", () => {
    const progress = aCardProgress({ cardId: "a", box: 3 });

    expect(findCardProgress(aSnapshotOf(progress), "a")).toEqual(progress);
  });
});

describe("recordCardProgress", () => {
  it("adds the progress without changing the original snapshot", () => {
    const progress = aCardProgress({ cardId: "a" });

    const updated = recordCardProgress(EMPTY_PROGRESS, progress);

    expect(updated.cards).toEqual({ a: progress });
    expect(EMPTY_PROGRESS.cards).toEqual({});
  });

  it("replaces the progress of the same card and keeps the others", () => {
    const snapshot = aSnapshotOf(
      aCardProgress({ cardId: "a", box: 1 }),
      aCardProgress({ cardId: "b" }),
    );

    const updated = recordCardProgress(snapshot, aCardProgress({ cardId: "a", box: 4 }));

    expect(updated.cards.a.box).toBe(4);
    expect(Object.keys(updated.cards)).toEqual(["a", "b"]);
  });
});
