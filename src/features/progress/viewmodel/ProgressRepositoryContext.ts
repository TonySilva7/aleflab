import { createContext, useContext } from "react";
import type { ProgressRepository } from "@/features/progress/model/ProgressRepository";

export const ProgressRepositoryContext = createContext<ProgressRepository | null>(null);

export function useProgressRepository(): ProgressRepository {
  const repository = useContext(ProgressRepositoryContext);
  if (!repository) {
    throw new Error(
      "useProgressRepository must be used inside a ProgressRepositoryContext provider.",
    );
  }
  return repository;
}
