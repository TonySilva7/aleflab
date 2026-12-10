import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { aCurriculum, aModule } from "@/features/curriculum/model/testing/builders";
import { EMPTY_ACTIVITY, recordStudyDay } from "../model/ActivityLog";
import { InMemoryActivityRepository } from "../model/InMemoryActivityRepository";
import { InMemoryProgressRepository } from "../model/InMemoryProgressRepository";
import { recordCardProgress, EMPTY_PROGRESS } from "../model/ProgressSnapshot";
import { aCardProgress } from "../model/testing/aCardProgress";
import { createProgressWrapper } from "./testing/providers";
import { useProgressViewModel } from "./useProgressViewModel";

const NOW = new Date(2026, 2, 10, 12);
const deck = {
  id: "d",
  title: "D",
  description: "",
  cards: [{ id: "a", deckId: "d", front: "f", back: "b", kind: "concept" as const }],
};
const curriculum = aCurriculum({ modules: [aModule({ deckIds: ["d"] })] });

describe("useProgressViewModel", () => {
  it("summarizes what the repositories hold", () => {
    const progress = new InMemoryProgressRepository();
    progress.save(
      recordCardProgress(EMPTY_PROGRESS, aCardProgress({ cardId: "a", box: 5, right: 2 })),
    );
    const activity = new InMemoryActivityRepository();
    activity.save(recordStudyDay(EMPTY_ACTIVITY, NOW));

    const { result } = renderHook(() => useProgressViewModel(curriculum, [deck]), {
      wrapper: createProgressWrapper({
        progress: progress,
        activity: activity,
        clock: { now: () => NOW },
      }),
    });

    expect(result.current.streak).toBe(1);
    expect(result.current.levels[0]).toMatchObject({
      cardsTotal: 1,
      cardsStudied: 1,
      cardsLearned: 1,
    });
  });

  it("is empty for a learner who did nothing yet", () => {
    const { result } = renderHook(() => useProgressViewModel(curriculum, [deck]), {
      wrapper: createProgressWrapper({
        progress: new InMemoryProgressRepository(),
        activity: new InMemoryActivityRepository(),
        clock: { now: () => NOW },
      }),
    });

    expect(result.current).toMatchObject({ streak: 0, studyDays: 0, weakPoints: [] });
  });
});
