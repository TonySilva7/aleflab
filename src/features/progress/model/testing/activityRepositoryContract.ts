import { describe, expect, it } from "vitest";
import { EMPTY_ACTIVITY, recordQuizResult, recordStudyDay } from "../ActivityLog";
import type { ActivityRepository } from "../ActivityRepository";

const NOW = new Date(2026, 2, 10, 9, 0);

/** Behavior every ActivityRepository implementation must honor (Liskov). */
export function describeActivityRepositoryContract(
  name: string,
  createRepository: () => ActivityRepository,
): void {
  describe(`${name} (ActivityRepository contract)`, () => {
    it("loads an empty log when nothing was saved", () => {
      expect(createRepository().load()).toEqual(EMPTY_ACTIVITY);
    });

    it("loads what was saved", () => {
      const repository = createRepository();
      const log = recordQuizResult(
        recordStudyDay(EMPTY_ACTIVITY, NOW),
        { quizId: "q", correct: 1, total: 2 },
        NOW,
      );

      repository.save(log);

      expect(repository.load()).toEqual(log);
    });

    it("reports a successful save", () => {
      expect(createRepository().save(EMPTY_ACTIVITY)).toEqual({ ok: true });
    });
  });
}
