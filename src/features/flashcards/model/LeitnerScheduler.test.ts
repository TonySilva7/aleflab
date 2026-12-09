import { describe, expect, it } from "vitest";
import { BOX_NUMBERS, type BoxNumber } from "@/features/progress/model/CardProgress";
import { aCardProgress } from "@/features/progress/model/testing/aCardProgress";
import { LEITNER_INTERVALS_IN_DAYS, leitnerScheduler } from "./LeitnerScheduler";
import type { ReviewRating } from "./ReviewRating";

const NOW = new Date(2026, 0, 10, 21, 30);

interface Case {
  startBox: BoxNumber;
  rating: ReviewRating;
  expectedBox: BoxNumber;
  expectedDays: number;
}

describe("leitnerScheduler", () => {
  it("has one interval per box", () => {
    expect(LEITNER_INTERVALS_IN_DAYS).toHaveLength(BOX_NUMBERS.length);
  });

  it("starts a new card in box 1, due right away, with no answers yet", () => {
    expect(leitnerScheduler.startingProgress("a", NOW)).toEqual({
      cardId: "a",
      box: 1,
      dueAt: NOW.toISOString(),
      right: 0,
      wrong: 0,
    });
  });

  const cases: readonly Case[] = [
    { startBox: 3, rating: "again", expectedBox: 1, expectedDays: 1 },
    { startBox: 1, rating: "again", expectedBox: 1, expectedDays: 1 },
    { startBox: 3, rating: "hard", expectedBox: 3, expectedDays: 4 },
    { startBox: 2, rating: "hard", expectedBox: 2, expectedDays: 2 },
    { startBox: 1, rating: "good", expectedBox: 2, expectedDays: 2 },
    { startBox: 3, rating: "good", expectedBox: 4, expectedDays: 8 },
    { startBox: 5, rating: "good", expectedBox: 5, expectedDays: 16 },
    { startBox: 1, rating: "easy", expectedBox: 3, expectedDays: 4 },
    { startBox: 3, rating: "easy", expectedBox: 5, expectedDays: 16 },
    { startBox: 4, rating: "easy", expectedBox: 5, expectedDays: 16 },
  ];

  it.each(cases)(
    "from box $startBox, '$rating' moves the card to box $expectedBox, due in $expectedDays days",
    (testCase) => {
      const current = aCardProgress({ box: testCase.startBox });

      const next = leitnerScheduler.schedule(current, testCase.rating, NOW);

      expect(next.box).toBe(testCase.expectedBox);
      expect(next.dueAt).toBe(new Date(2026, 0, 10 + testCase.expectedDays).toISOString());
    },
  );

  it("counts a wrong answer only for 'again'", () => {
    const current = aCardProgress({ right: 2, wrong: 1 });

    expect(leitnerScheduler.schedule(current, "again", NOW)).toMatchObject({ right: 2, wrong: 2 });
  });

  it.each<ReviewRating>(["hard", "good", "easy"])("counts a right answer for '%s'", (rating) => {
    const current = aCardProgress({ right: 2, wrong: 1 });

    expect(leitnerScheduler.schedule(current, rating, NOW)).toMatchObject({ right: 3, wrong: 1 });
  });

  it("does not mutate the progress it receives", () => {
    const current = Object.freeze(aCardProgress({ box: 2 }));

    expect(() => leitnerScheduler.schedule(current, "good", NOW)).not.toThrow();
    expect(current.box).toBe(2);
  });
});
