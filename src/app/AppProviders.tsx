"use client";

import { useState, type ReactNode } from "react";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import type { ProgressRepository } from "@/features/progress/model/ProgressRepository";
import { ProgressRepositoryContext } from "@/features/progress/viewmodel/ProgressRepositoryContext";
import { ClockContext } from "@/shared/hooks/ClockContext";
import {
  LocalStorageProgressRepository,
  type KeyValueStorage,
} from "@/shared/infra/LocalStorageProgressRepository";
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

function createProgressRepository(): ProgressRepository {
  // Static export: the server render has no localStorage. Screens that read progress
  // wait for the browser (ClientOnly), so this server instance is never read.
  if (typeof window === "undefined") return new InMemoryProgressRepository();
  return new LocalStorageProgressRepository(browserStorage());
}

/** Composition root: the only place that picks the concrete clock and repository. */
export function AppProviders({ children }: { children: ReactNode }) {
  const [repository] = useState(createProgressRepository);
  return (
    <ClockContext value={systemClock}>
      <ProgressRepositoryContext value={repository}>{children}</ProgressRepositoryContext>
    </ClockContext>
  );
}
