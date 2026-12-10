import { describe, expect, it } from "vitest";
import {
  bestPercent,
  currentStreak,
  EMPTY_ACTIVITY,
  localDateKey,
  recordQuizResult,
  recordStudyDay,
  resultsOf,
} from "./ActivityLog";

const day = (month: number, date: number, hour = 10) => new Date(2026, month - 1, date, hour);

describe("localDateKey", () => {
  it("writes the local calendar day, with two digits", () => {
    expect(localDateKey(day(1, 5))).toBe("2026-01-05");
    expect(localDateKey(new Date(2026, 11, 31, 23, 59))).toBe("2026-12-31");
  });
});

describe("recordStudyDay", () => {
  it("counts the day once, however many times the learner studies in it", () => {
    const once = recordStudyDay(EMPTY_ACTIVITY, day(3, 1, 8));
    const twice = recordStudyDay(once, day(3, 1, 21));

    expect(twice.studyDays).toEqual(["2026-03-01"]);
    expect(twice).toBe(once);
  });

  it("does not change the log it receives", () => {
    recordStudyDay(EMPTY_ACTIVITY, day(3, 1));

    expect(EMPTY_ACTIVITY.studyDays).toEqual([]);
  });
});

describe("currentStreak", () => {
  const studied = (...days: [number, number][]) =>
    days.reduce((log, [month, date]) => recordStudyDay(log, day(month, date)), EMPTY_ACTIVITY);

  it("is zero when the learner never studied", () => {
    expect(currentStreak(EMPTY_ACTIVITY, day(3, 10))).toBe(0);
  });

  it("counts the days in a row up to today", () => {
    expect(currentStreak(studied([3, 8], [3, 9], [3, 10]), day(3, 10))).toBe(3);
  });

  it("keeps the streak alive until the end of today when yesterday was studied", () => {
    expect(currentStreak(studied([3, 8], [3, 9]), day(3, 10))).toBe(2);
  });

  it("breaks the streak after a whole day without study", () => {
    expect(currentStreak(studied([3, 7], [3, 8]), day(3, 10))).toBe(0);
  });

  it("stops at a gap", () => {
    expect(currentStreak(studied([3, 5], [3, 8], [3, 9], [3, 10]), day(3, 10))).toBe(3);
  });

  it("counts across a month boundary", () => {
    expect(currentStreak(studied([2, 28], [3, 1]), day(3, 1))).toBe(2);
  });
});

describe("quiz results", () => {
  it("records a result and counts that day as a day of study", () => {
    const log = recordQuizResult(EMPTY_ACTIVITY, { quizId: "q", correct: 3, total: 4 }, day(3, 10));

    expect(log.quizResults).toEqual([
      { quizId: "q", correct: 3, total: 4, at: day(3, 10).toISOString() },
    ]);
    expect(log.studyDays).toEqual(["2026-03-10"]);
  });

  it("keeps every attempt and finds the best score of a quiz", () => {
    let log = recordQuizResult(EMPTY_ACTIVITY, { quizId: "q", correct: 1, total: 4 }, day(3, 10));
    log = recordQuizResult(log, { quizId: "q", correct: 3, total: 4 }, day(3, 11));
    log = recordQuizResult(log, { quizId: "other", correct: 4, total: 4 }, day(3, 11));

    expect(resultsOf(log, "q")).toHaveLength(2);
    expect(bestPercent(log, "q")).toBe(75);
  });

  it("has no best score for a quiz that was never finished", () => {
    expect(bestPercent(EMPTY_ACTIVITY, "q")).toBeUndefined();
  });
});
