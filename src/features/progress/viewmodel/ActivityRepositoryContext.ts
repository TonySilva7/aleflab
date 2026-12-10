import { createContext, useContext } from "react";
import type { ActivityRepository } from "../model/ActivityRepository";

/** Provided by the composition root. Without a provider, nothing is recorded (see useActivityRecorder). */
export const ActivityRepositoryContext = createContext<ActivityRepository | null>(null);

export function useActivityRepository(): ActivityRepository {
  const repository = useContext(ActivityRepositoryContext);
  if (!repository)
    throw new Error(
      "useActivityRepository must be used inside an ActivityRepositoryContext provider.",
    );
  return repository;
}
