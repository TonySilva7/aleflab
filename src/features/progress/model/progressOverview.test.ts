import { describe, expect, it } from "vitest";
import { aCurriculum, aLevel, aModule } from "@/features/curriculum/model/testing/builders";
import type { Card, Deck } from "@/features/flashcards/model/Card";
import { EMPTY_ACTIVITY, recordQuizResult, recordStudyDay } from "./ActivityLog";
import { aCardProgress } from "./testing/aCardProgress";
import { EMPTY_PROGRESS, recordCardProgress } from "./ProgressSnapshot";
import { buildProgressOverview, type OverviewInput } from "./progressOverview";

const TODAY = new Date(2026, 2, 10, 12);
const card = (id: string, deckId: string): Card => ({
  id,
  deckId,
  front: "f",
  back: "b",
  kind: "concept",
});
const deck = (id: string, cardIds: string[]): Deck => ({
  id,
  title: id,
  description: "",
  cards: cardIds.map((cardId) => card(cardId, id)),
});

const curriculum = aCurriculum({
  levels: [aLevel({ id: "nivel-1", order: 1 }), aLevel({ id: "nivel-2", order: 2, title: "Two" })],
  modules: [
    aModule({ id: "m1", levelId: "nivel-1", deckIds: ["d1"], quizIds: ["q1"] }),
    aModule({ id: "m2", levelId: "nivel-2", deckIds: ["d2"] }),
  ],
});
const decks = [deck("d1", ["a", "b", "c"]), deck("d2", ["x"])];

function overviewOf(overrides: Partial<OverviewInput> = {}) {
  return buildProgressOverview({
    curriculum,
    decks,
    snapshot: EMPTY_PROGRESS,
    activity: EMPTY_ACTIVITY,
    today: TODAY,
    ...overrides,
  });
}

describe("buildProgressOverview", () => {
  it("starts with nothing studied, and counts what exists", () => {
    const overview = overviewOf();

    expect(overview.streak).toBe(0);
    expect(overview.studyDays).toBe(0);
    expect(overview.levels[0]).toMatchObject({
      cardsTotal: 3,
      cardsStudied: 0,
      quizzesTotal: 1,
      quizzesDone: 0,
    });
    expect(overview.levels[0].modules[0].accuracyPercent).toBeUndefined();
    expect(overview.weakPoints).toEqual([]);
  });

  it("counts studied and learned cards, and the accuracy on them", () => {
    const snapshot = [
      aCardProgress({ cardId: "a", box: 5, right: 4, wrong: 0 }),
      aCardProgress({ cardId: "b", box: 2, right: 1, wrong: 1 }),
    ].reduce(recordCardProgress, EMPTY_PROGRESS);

    const [first, second] = overviewOf({ snapshot }).levels;

    expect(first.modules[0]).toMatchObject({
      cardsStudied: 2,
      cardsLearned: 1,
      answers: 6,
      accuracyPercent: 83,
    });
    expect(second.cardsStudied).toBe(0);
  });

  it("ignores progress on cards that are in no deck of the module", () => {
    const snapshot = recordCardProgress(
      EMPTY_PROGRESS,
      aCardProgress({ cardId: "elsewhere", right: 9 }),
    );

    expect(overviewOf({ snapshot }).levels[0].cardsStudied).toBe(0);
  });

  it("uses the best score of each finished quiz", () => {
    let activity = recordQuizResult(EMPTY_ACTIVITY, { quizId: "q1", correct: 1, total: 4 }, TODAY);
    activity = recordQuizResult(activity, { quizId: "q1", correct: 3, total: 4 }, TODAY);

    expect(overviewOf({ activity }).levels[0].modules[0]).toMatchObject({
      quizzesDone: 1,
      quizPercent: 75,
    });
  });

  it("reports the streak and the days of study", () => {
    const activity = recordStudyDay(recordStudyDay(EMPTY_ACTIVITY, new Date(2026, 2, 9)), TODAY);

    expect(overviewOf({ activity })).toMatchObject({ streak: 2, studyDays: 2 });
  });

  describe("weak points", () => {
    const weakCards = recordCardProgress(
      EMPTY_PROGRESS,
      aCardProgress({ cardId: "a", box: 1, right: 1, wrong: 4 }),
    );

    it("flags a module with low accuracy after enough answers", () => {
      expect(overviewOf({ snapshot: weakCards }).weakPoints.map((weak) => weak.moduleId)).toEqual([
        "m1",
      ]);
    });

    it("does not flag low accuracy that rests on too few answers", () => {
      const snapshot = recordCardProgress(
        EMPTY_PROGRESS,
        aCardProgress({ cardId: "a", right: 0, wrong: 2 }),
      );

      expect(overviewOf({ snapshot }).weakPoints).toEqual([]);
    });

    it("flags a module whose quiz went badly, worst first", () => {
      const activity = recordQuizResult(
        EMPTY_ACTIVITY,
        { quizId: "q1", correct: 1, total: 4 },
        TODAY,
      );

      expect(overviewOf({ snapshot: weakCards, activity }).weakPoints[0]).toMatchObject({
        moduleId: "m1",
        quizPercent: 25,
      });
    });

    it("does not flag a module that goes well", () => {
      const snapshot = recordCardProgress(
        EMPTY_PROGRESS,
        aCardProgress({ cardId: "a", box: 5, right: 9, wrong: 1 }),
      );

      expect(overviewOf({ snapshot }).weakPoints).toEqual([]);
    });
  });
});
