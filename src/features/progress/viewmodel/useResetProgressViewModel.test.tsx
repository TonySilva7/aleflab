import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { InMemoryMistakesRepository } from "@/features/flashcards/model/InMemoryMistakesRepository";
import { MistakesRepositoryContext } from "@/features/flashcards/viewmodel/MistakesRepositoryContext";
import { EMPTY_ACTIVITY, recordStudyDay } from "../model/ActivityLog";
import { InMemoryActivityRepository } from "../model/InMemoryActivityRepository";
import { InMemoryProgressRepository } from "../model/InMemoryProgressRepository";
import { EMPTY_PROGRESS, recordCardProgress } from "../model/ProgressSnapshot";
import { aCardProgress } from "../model/testing/aCardProgress";
import { ActivityRepositoryContext } from "./ActivityRepositoryContext";
import { ProgressRepositoryContext } from "./ProgressRepositoryContext";
import { useResetProgressViewModel } from "./useResetProgressViewModel";

const failingProgress = {
  load: () => EMPTY_PROGRESS,
  save: () => ({ ok: false, reason: "storage-unavailable" }) as const,
};

function setup(progress = new InMemoryProgressRepository()) {
  const mistakes = new InMemoryMistakesRepository();
  const activity = new InMemoryActivityRepository();
  progress.save(recordCardProgress(EMPTY_PROGRESS, aCardProgress({ cardId: "a", right: 3 })));
  mistakes.save([{ id: "m", deckId: "mistakes", front: "f", back: "b", kind: "concept" }]);
  activity.save(recordStudyDay(EMPTY_ACTIVITY, new Date(2026, 2, 10)));
  const onReset = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ProgressRepositoryContext value={progress}>
      <MistakesRepositoryContext value={mistakes}>
        <ActivityRepositoryContext value={activity}>{children}</ActivityRepositoryContext>
      </MistakesRepositoryContext>
    </ProgressRepositoryContext>
  );
  const view = renderHook(() => useResetProgressViewModel(onReset), { wrapper });
  return { ...view, progress, mistakes, activity, onReset };
}

describe("useResetProgressViewModel", () => {
  it("asks first and wipes nothing until the learner confirms", () => {
    const { result, progress, mistakes, activity } = setup();

    act(() => result.current.ask());

    expect(result.current.status).toBe("confirming");
    expect(Object.keys(progress.load().cards)).toHaveLength(1);
    expect(mistakes.load()).toHaveLength(1);
    expect(activity.load().studyDays).toHaveLength(1);
  });

  it("cancels without touching anything", () => {
    const { result, progress, onReset } = setup();
    act(() => result.current.ask());

    act(() => result.current.cancel());

    expect(result.current.status).toBe("idle");
    expect(Object.keys(progress.load().cards)).toHaveLength(1);
    expect(onReset).not.toHaveBeenCalled();
  });

  it("wipes the cards, the mistakes, the study days and the quiz scores when confirmed", () => {
    const { result, progress, mistakes, activity, onReset } = setup();
    act(() => result.current.ask());

    act(() => result.current.confirm());

    expect(result.current.status).toBe("done");
    expect(progress.load()).toEqual(EMPTY_PROGRESS);
    expect(mistakes.load()).toEqual([]);
    expect(activity.load()).toEqual(EMPTY_ACTIVITY);
    expect(onReset).toHaveBeenCalledOnce();
  });

  it("says so when the browser could not save the empty data", () => {
    const { result } = setup(failingProgress as unknown as InMemoryProgressRepository);
    act(() => result.current.ask());

    act(() => result.current.confirm());

    expect(result.current.status).toBe("failed");
  });
});
