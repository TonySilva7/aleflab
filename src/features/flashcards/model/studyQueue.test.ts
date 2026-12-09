import { describe, expect, it } from "vitest";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { EMPTY_PROGRESS } from "@/features/progress/model/ProgressSnapshot";
import { buildStudyQueue, isDue } from "./studyQueue";
import { aDeck, cardsNamed } from "./testing/builders";

const NOW = new Date(2026, 0, 10, 9, 0);
const YESTERDAY = new Date(2026, 0, 9).toISOString();
const LAST_WEEK = new Date(2026, 0, 3).toISOString();
const TOMORROW = new Date(2026, 0, 11).toISOString();

const deck = aDeck(...cardsNamed("a", "b", "c", "d"));
const ids = (cards: readonly { id: string }[]) => cards.map((card) => card.id);

describe("isDue", () => {
  it("is due exactly at the due date", () => {
    expect(isDue(aCardProgress({ dueAt: NOW.toISOString() }), NOW)).toBe(true);
  });

  it("is not due before the due date", () => {
    expect(isDue(aCardProgress({ dueAt: TOMORROW }), NOW)).toBe(false);
  });
});

describe("buildStudyQueue", () => {
  const snapshot = aSnapshotOf(
    aCardProgress({ cardId: "a", dueAt: YESTERDAY }),
    aCardProgress({ cardId: "b", dueAt: TOMORROW }),
    aCardProgress({ cardId: "c", dueAt: LAST_WEEK }),
  );

  it("puts the oldest overdue reviews first, then never-studied cards, and skips future ones", () => {
    expect(ids(buildStudyQueue(deck, snapshot, { now: NOW, mode: "due" }))).toEqual([
      "c",
      "a",
      "d",
    ]);
  });

  it("offers every new card in deck order when nothing was studied yet", () => {
    expect(ids(buildStudyQueue(deck, EMPTY_PROGRESS, { now: NOW, mode: "due" }))).toEqual([
      "a",
      "b",
      "c",
      "d",
    ]);
  });

  it("is empty when everything is scheduled for the future", () => {
    const allFuture = aSnapshotOf(
      ...["a", "b", "c", "d"].map((cardId) => aCardProgress({ cardId, dueAt: TOMORROW })),
    );

    expect(buildStudyQueue(deck, allFuture, { now: NOW, mode: "due" })).toEqual([]);
  });

  it("returns the whole deck in order in 'all' mode, even before the due date", () => {
    expect(ids(buildStudyQueue(deck, snapshot, { now: NOW, mode: "all" }))).toEqual([
      "a",
      "b",
      "c",
      "d",
    ]);
  });
});
