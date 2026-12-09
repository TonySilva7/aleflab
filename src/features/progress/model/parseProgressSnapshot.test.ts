import { describe, expect, it } from "vitest";
import { parseProgressSnapshot } from "./parseProgressSnapshot";
import { EMPTY_PROGRESS } from "./ProgressSnapshot";
import { aCardProgress, aSnapshotOf } from "./testing/aCardProgress";

describe("parseProgressSnapshot", () => {
  it("accepts a valid snapshot", () => {
    const snapshot = aSnapshotOf(aCardProgress({ cardId: "a", box: 4, right: 3, wrong: 1 }));

    expect(parseProgressSnapshot(snapshot)).toEqual(snapshot);
  });

  it.each([null, undefined, "text", 42, [], {}])("returns an empty snapshot for %j", (raw) => {
    expect(parseProgressSnapshot(raw)).toEqual(EMPTY_PROGRESS);
  });

  it("returns an empty snapshot for an unknown version", () => {
    expect(parseProgressSnapshot({ version: 99, cards: {} })).toEqual(EMPTY_PROGRESS);
  });

  it("keeps valid cards and drops invalid ones", () => {
    const valid = aCardProgress({ cardId: "good" });
    const raw = {
      ...aSnapshotOf(valid),
      cards: {
        good: valid,
        badBox: { ...aCardProgress({ cardId: "badBox" }), box: 9 },
        badDate: { ...aCardProgress({ cardId: "badDate" }), dueAt: "not a date" },
        badCount: { ...aCardProgress({ cardId: "badCount" }), wrong: -1 },
        mismatch: aCardProgress({ cardId: "other" }),
      },
    };

    expect(Object.keys(parseProgressSnapshot(raw).cards)).toEqual(["good"]);
  });
});
