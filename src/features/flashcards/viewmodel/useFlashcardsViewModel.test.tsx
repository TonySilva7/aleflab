import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryActivityRepository } from "@/features/progress/model/InMemoryActivityRepository";
import { ActivityRepositoryContext } from "@/features/progress/viewmodel/ActivityRepositoryContext";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import type { ProgressRepository } from "@/features/progress/model/ProgressRepository";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { aDeck, cardsNamed } from "../model/testing/builders";
import { createWrapper, FakeClock } from "./testing/providers";
import { useFlashcardsViewModel } from "./useFlashcardsViewModel";

const TODAY = new Date(2026, 0, 10, 9, 0);
const deck = aDeck(...cardsNamed("a", "b", "c"));

let repository: InMemoryProgressRepository;
let clock: FakeClock;

function renderViewModel(overrideRepository: ProgressRepository = repository) {
  return renderHook(() => useFlashcardsViewModel(deck), {
    wrapper: createWrapper(overrideRepository, clock),
  });
}

beforeEach(() => {
  repository = new InMemoryProgressRepository();
  clock = new FakeClock(TODAY);
});

describe("useFlashcardsViewModel", () => {
  it("starts with the first new card, face down", () => {
    const { result } = renderViewModel();

    expect(result.current.currentCard?.id).toBe("a");
    expect(result.current.isFlipped).toBe(false);
    expect(result.current.queueSize).toBe(3);
    expect(result.current.summary).toEqual({ total: 3, newCount: 3, reviewCount: 0 });
  });

  it("flips the card and flips it back", () => {
    const { result } = renderViewModel();

    act(() => result.current.flip());
    expect(result.current.isFlipped).toBe(true);

    act(() => result.current.flip());
    expect(result.current.isFlipped).toBe(false);
  });

  it("ignores a rating while the card is still face down", () => {
    const { result } = renderViewModel();

    act(() => result.current.rate("good"));

    expect(result.current.currentCard?.id).toBe("a");
    expect(repository.load().cards).toEqual({});
  });

  it("moves to the next card, face down, and saves the progress after a rating", () => {
    const { result } = renderViewModel();

    act(() => result.current.flip());
    act(() => result.current.rate("good"));

    expect(result.current.currentCard?.id).toBe("b");
    expect(result.current.isFlipped).toBe(false);
    expect(result.current.position).toBe(1);
    expect(repository.load().cards.a).toMatchObject({ box: 2, right: 1, wrong: 0 });
  });

  it("sends a card back to box 1 and counts the error when the answer is wrong", () => {
    repository.save(
      aSnapshotOf(aCardProgress({ cardId: "a", box: 4, dueAt: TODAY.toISOString() })),
    );
    const { result } = renderViewModel();

    act(() => result.current.flip());
    act(() => result.current.rate("again"));

    expect(repository.load().cards.a).toMatchObject({ box: 1, wrong: 1 });
  });

  it("finishes the session after the last card", () => {
    const { result } = renderViewModel();

    for (let index = 0; index < 3; index += 1) {
      act(() => result.current.flip());
      act(() => result.current.rate("easy"));
    }

    expect(result.current.isFinished).toBe(true);
    expect(result.current.currentCard).toBeUndefined();
    expect(result.current.summary.newCount).toBe(0);
  });

  it("keeps the progress when the screen is opened again", () => {
    const first = renderViewModel();
    act(() => first.result.current.flip());
    act(() => first.result.current.rate("good"));
    first.unmount();

    const reopened = renderViewModel();

    expect(reopened.result.current.queueSize).toBe(2);
    expect(reopened.result.current.currentCard?.id).toBe("b");
  });

  it("brings a card back for review once its due date arrives", () => {
    const first = renderViewModel();
    act(() => first.result.current.flip());
    act(() => first.result.current.rate("good"));
    first.unmount();
    clock.setNow(new Date(2026, 0, 12, 8, 0));

    const twoDaysLater = renderViewModel();

    expect(twoDaysLater.result.current.currentCard?.id).toBe("a");
    expect(twoDaysLater.result.current.summary.reviewCount).toBe(1);
  });

  it("has nothing to study today when every card is scheduled for later, but can study all", () => {
    const future = new Date(2026, 0, 20).toISOString();
    repository.save(
      aSnapshotOf(...["a", "b", "c"].map((cardId) => aCardProgress({ cardId, dueAt: future }))),
    );
    const { result } = renderViewModel();
    expect(result.current.queueSize).toBe(0);
    expect(result.current.isFinished).toBe(true);

    act(() => result.current.startSession("all"));

    expect(result.current.mode).toBe("all");
    expect(result.current.queueSize).toBe(3);
    expect(result.current.currentCard?.id).toBe("a");
  });

  it("reports when the progress could not be saved", () => {
    const failingRepository: ProgressRepository = {
      load: () => repository.load(),
      save: () => ({ ok: false, reason: "storage-unavailable" }),
    };
    const { result } = renderViewModel(failingRepository);

    act(() => result.current.flip());
    act(() => result.current.rate("good"));

    expect(result.current.hasSaveError).toBe(true);
    expect(result.current.currentCard?.id).toBe("b");
  });
});

describe("useFlashcardsViewModel activity", () => {
  it("counts the day as a day of study when a card is rated", () => {
    const activity = new InMemoryActivityRepository();
    const Base = createWrapper(repository, clock);
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Base>
        <ActivityRepositoryContext value={activity}>{children}</ActivityRepositoryContext>
      </Base>
    );
    const { result } = renderHook(() => useFlashcardsViewModel(deck), { wrapper });
    expect(activity.load().studyDays).toEqual([]);

    act(() => result.current.flip());
    act(() => result.current.rate("good"));

    expect(activity.load().studyDays).toEqual(["2026-01-10"]);
  });
});
