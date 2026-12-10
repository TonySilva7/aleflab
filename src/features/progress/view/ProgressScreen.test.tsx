import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { aCurriculum, aLevel, aModule } from "@/features/curriculum/model/testing/builders";
import { EMPTY_ACTIVITY, recordQuizResult, recordStudyDay } from "../model/ActivityLog";
import { InMemoryActivityRepository } from "../model/InMemoryActivityRepository";
import { InMemoryProgressRepository } from "../model/InMemoryProgressRepository";
import { EMPTY_PROGRESS, recordCardProgress } from "../model/ProgressSnapshot";
import { aCardProgress } from "../model/testing/aCardProgress";
import { createProgressWrapper } from "../viewmodel/testing/providers";
import { ProgressScreen } from "./ProgressScreen";

const NOW = new Date(2026, 2, 10, 12);
const deck = {
  id: "d",
  title: "D",
  description: "",
  cards: [{ id: "a", deckId: "d", front: "f", back: "b", kind: "concept" as const }],
};
const curriculum = aCurriculum({
  levels: [aLevel({ title: "Alfabetização" })],
  modules: [aModule({ id: "m", title: "Alfabeto", deckIds: ["d"], quizIds: ["q"] })],
});

function renderScreen(
  setup: (
    progress: InMemoryProgressRepository,
    activity: InMemoryActivityRepository,
  ) => void = () => undefined,
) {
  const progress = new InMemoryProgressRepository();
  const activity = new InMemoryActivityRepository();
  setup(progress, activity);
  return render(<ProgressScreen curriculum={curriculum} decks={[deck]} />, {
    wrapper: createProgressWrapper(progress, activity, { now: () => NOW }),
  });
}

describe("ProgressScreen", () => {
  it("invites a new learner to start, with nothing to reinforce", () => {
    renderScreen();

    expect(screen.getByText(/Estude um cartão ou termine um quiz/)).toBeInTheDocument();
    expect(screen.getByText(/Nada para reforçar/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Alfabeto" })).toHaveAttribute("href", "/modulos/m");
  });

  it("shows the streak, the cards and the quiz of each level", () => {
    renderScreen((progress, activity) => {
      progress.save(
        recordCardProgress(EMPTY_PROGRESS, aCardProgress({ cardId: "a", box: 5, right: 3 })),
      );
      activity.save(
        recordQuizResult(
          recordStudyDay(EMPTY_ACTIVITY, NOW),
          { quizId: "q", correct: 3, total: 4 },
          NOW,
        ),
      );
    });

    expect(screen.getByText("1 dia seguido")).toBeInTheDocument();
    const level = screen.getByRole("region", { name: "Nível 1 · Alfabetização" });
    expect(
      within(level).getByText(
        /1 de 1 cartões estudados · 1 bem aprendidos · 1 de 1 quizzes feitos/,
      ),
    ).toBeInTheDocument();
    expect(within(level).getByText(/nota 75%/)).toBeInTheDocument();
  });

  it("lists a weak point with a link to its module", () => {
    renderScreen((progress) => {
      progress.save(
        recordCardProgress(EMPTY_PROGRESS, aCardProgress({ cardId: "a", right: 1, wrong: 5 })),
      );
    });

    const weak = screen.getByRole("region", { name: "Para reforçar" });
    expect(within(weak).getByRole("link", { name: "Alfabeto" })).toBeInTheDocument();
  });
});
