import type { ReactNode } from "react";
import { InMemoryMistakesRepository } from "@/features/flashcards/model/InMemoryMistakesRepository";
import type { MistakesRepository } from "@/features/flashcards/model/MistakesRepository";
import { MistakesRepositoryContext } from "@/features/flashcards/viewmodel/MistakesRepositoryContext";
import { ClockContext } from "@/shared/hooks/ClockContext";
import type { Clock } from "@/shared/lib/Clock";
import type { ActivityRepository } from "../../model/ActivityRepository";
import type { ProgressRepository } from "../../model/ProgressRepository";
import { ActivityRepositoryContext } from "../ActivityRepositoryContext";
import { ProgressRepositoryContext } from "../ProgressRepositoryContext";

interface Repositories {
  progress: ProgressRepository;
  activity: ActivityRepository;
  clock: Clock;
  mistakes?: MistakesRepository;
}

export function createProgressWrapper({
  progress,
  activity,
  clock,
  mistakes = new InMemoryMistakesRepository(),
}: Repositories) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <ClockContext value={clock}>
        <ProgressRepositoryContext value={progress}>
          <MistakesRepositoryContext value={mistakes}>
            <ActivityRepositoryContext value={activity}>{children}</ActivityRepositoryContext>
          </MistakesRepositoryContext>
        </ProgressRepositoryContext>
      </ClockContext>
    );
  };
}
