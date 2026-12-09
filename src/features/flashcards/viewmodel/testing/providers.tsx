import type { ReactNode } from "react";
import type { MistakesRepository } from "../../model/MistakesRepository";
import { InMemoryMistakesRepository } from "../../model/InMemoryMistakesRepository";
import { MistakesRepositoryContext } from "../MistakesRepositoryContext";
import type { ProgressRepository } from "@/features/progress/model/ProgressRepository";
import { ProgressRepositoryContext } from "@/features/progress/viewmodel/ProgressRepositoryContext";
import { ClockContext } from "@/shared/hooks/ClockContext";
import type { Clock } from "@/shared/lib/Clock";

/** A clock the test can move forward. */
export class FakeClock implements Clock {
  constructor(private current: Date) {}

  now(): Date {
    return this.current;
  }

  setNow(next: Date): void {
    this.current = next;
  }
}

export function createWrapper(
  repository: ProgressRepository,
  clock: Clock,
  mistakesRepository: MistakesRepository = new InMemoryMistakesRepository(),
) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <ClockContext value={clock}>
        <ProgressRepositoryContext value={repository}>
          <MistakesRepositoryContext value={mistakesRepository}>
            {children}
          </MistakesRepositoryContext>
        </ProgressRepositoryContext>
      </ClockContext>
    );
  };
}
