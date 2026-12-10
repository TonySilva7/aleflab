"use client";

import { useState, type ReactNode } from "react";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { InMemoryMistakesRepository } from "@/features/flashcards/model/InMemoryMistakesRepository";
import type { MistakesRepository } from "@/features/flashcards/model/MistakesRepository";
import { MistakesRepositoryContext } from "@/features/flashcards/viewmodel/MistakesRepositoryContext";
import type { ProgressRepository } from "@/features/progress/model/ProgressRepository";
import { InMemoryActivityRepository } from "@/features/progress/model/InMemoryActivityRepository";
import type { ActivityRepository } from "@/features/progress/model/ActivityRepository";
import { ActivityRepositoryContext } from "@/features/progress/viewmodel/ActivityRepositoryContext";
import { ProgressRepositoryContext } from "@/features/progress/viewmodel/ProgressRepositoryContext";
import { ClockContext } from "@/shared/hooks/ClockContext";
import {
  LocalStorageProgressRepository,
  type KeyValueStorage,
} from "@/shared/infra/LocalStorageProgressRepository";
import { LocalStorageActivityRepository } from "@/shared/infra/LocalStorageActivityRepository";
import { LocalStorageMistakesRepository } from "@/shared/infra/LocalStorageMistakesRepository";
import { systemClock } from "@/shared/infra/SystemClock";

/** Storage that always fails, used when the browser blocks access to localStorage. */
const blockedStorage: KeyValueStorage = {
  getItem: () => {
    throw new Error("localStorage is blocked");
  },
  setItem: () => {
    throw new Error("localStorage is blocked");
  },
};

function browserStorage(): KeyValueStorage {
  try {
    return window.localStorage;
  } catch {
    // Some browsers throw on access when site data is blocked; the repository reports it.
    return blockedStorage;
  }
}

interface Repositories {
  readonly progress: ProgressRepository;
  readonly mistakes: MistakesRepository;
  readonly activity: ActivityRepository;
}

function createRepositories(): Repositories {
  // Static export: the server render has no localStorage. Screens that read saved data
  // wait for the browser (ClientOnly), so these server instances are never read.
  if (typeof window === "undefined") {
    return {
      progress: new InMemoryProgressRepository(),
      mistakes: new InMemoryMistakesRepository(),
      activity: new InMemoryActivityRepository(),
    };
  }
  const storage = browserStorage();
  return {
    progress: new LocalStorageProgressRepository(storage),
    mistakes: new LocalStorageMistakesRepository(storage),
    activity: new LocalStorageActivityRepository(storage),
  };
}

/** Composition root: the only place that picks the concrete clock and repositories. */
export function AppProviders({ children }: { children: ReactNode }) {
  const [repositories] = useState(createRepositories);
  return (
    <ClockContext value={systemClock}>
      <ProgressRepositoryContext value={repositories.progress}>
        <MistakesRepositoryContext value={repositories.mistakes}>
          <ActivityRepositoryContext value={repositories.activity}>
            {children}
          </ActivityRepositoryContext>
        </MistakesRepositoryContext>
      </ProgressRepositoryContext>
    </ClockContext>
  );
}
