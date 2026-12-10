import { useState } from "react";
import type { Curriculum } from "@/features/curriculum/model/Curriculum";
import type { Deck } from "@/features/flashcards/model/Card";
import { useClock } from "@/shared/hooks/ClockContext";
import { buildProgressOverview, type ProgressOverview } from "../model/progressOverview";
import { useActivityRepository } from "./ActivityRepositoryContext";
import { useProgressRepository } from "./ProgressRepositoryContext";

/** The progress dashboard. Reads saved data once on mount, so mount it in the browser only. */
export function useProgressViewModel(
  curriculum: Curriculum,
  decks: readonly Deck[],
): ProgressOverview {
  const progressRepository = useProgressRepository();
  const activityRepository = useActivityRepository();
  const clock = useClock();
  const [overview] = useState(() =>
    buildProgressOverview({
      curriculum,
      decks,
      snapshot: progressRepository.load(),
      activity: activityRepository.load(),
      today: clock.now(),
    }),
  );
  return overview;
}
