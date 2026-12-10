import { describe, expect, it } from "vitest";
import { EMPTY_ACTIVITY } from "./ActivityLog";
import { parseActivityLog } from "./parseActivityLog";

const valid = {
  version: 1,
  studyDays: ["2026-03-01", "2026-03-02"],
  quizResults: [{ quizId: "q", correct: 2, total: 3, at: "2026-03-02T10:00:00.000Z" }],
};

describe("parseActivityLog", () => {
  it("accepts a valid log", () => {
    expect(parseActivityLog(valid)).toEqual(valid);
  });

  it.each([null, undefined, "text", 42, [], {}])("returns an empty log for %j", (raw) => {
    expect(parseActivityLog(raw)).toEqual(EMPTY_ACTIVITY);
  });

  it("returns an empty log for an unknown version", () => {
    expect(parseActivityLog({ ...valid, version: 9 })).toEqual(EMPTY_ACTIVITY);
  });

  it("drops days that are not dates and repeated days", () => {
    const log = parseActivityLog({
      ...valid,
      studyDays: ["2026-03-01", "yesterday", 5, "2026-03-01"],
    });

    expect(log.studyDays).toEqual(["2026-03-01"]);
  });

  it("drops invalid quiz results and keeps the valid ones", () => {
    const log = parseActivityLog({
      ...valid,
      quizResults: [
        valid.quizResults[0],
        { quizId: "", correct: 1, total: 2, at: "2026-03-02T10:00:00.000Z" },
        { quizId: "q", correct: 5, total: 2, at: "2026-03-02T10:00:00.000Z" },
        { quizId: "q", correct: 1, total: 2, at: "not a date" },
        "no",
      ],
    });

    expect(log.quizResults).toEqual(valid.quizResults);
  });

  it("recovers from fields with the wrong type", () => {
    expect(parseActivityLog({ version: 1, studyDays: "x", quizResults: 3 })).toEqual(
      EMPTY_ACTIVITY,
    );
  });
});
