import type { ReactNode } from "react";
import { ClockContext } from "@/shared/hooks/ClockContext";
import type { Clock } from "@/shared/lib/Clock";
import type { ActivityRepository } from "../../model/ActivityRepository";
import type { ProgressRepository } from "../../model/ProgressRepository";
import { ActivityRepositoryContext } from "../ActivityRepositoryContext";
import { ProgressRepositoryContext } from "../ProgressRepositoryContext";

export function createProgressWrapper(
  progress: ProgressRepository,
  activity: ActivityRepository,
  clock: Clock,
) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <ClockContext value={clock}>
        <ProgressRepositoryContext value={progress}>
          <ActivityRepositoryContext value={activity}>{children}</ActivityRepositoryContext>
        </ProgressRepositoryContext>
      </ClockContext>
    );
  };
}
