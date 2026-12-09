import { createContext, useContext } from "react";
import type { MistakesRepository } from "../model/MistakesRepository";

export const MistakesRepositoryContext = createContext<MistakesRepository | null>(null);

export function useMistakesRepository(): MistakesRepository {
  const repository = useContext(MistakesRepositoryContext);
  if (!repository) {
    throw new Error(
      "useMistakesRepository must be used inside a MistakesRepositoryContext provider.",
    );
  }
  return repository;
}
