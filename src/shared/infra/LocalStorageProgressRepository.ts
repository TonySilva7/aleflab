import { parseProgressSnapshot } from "@/features/progress/model/parseProgressSnapshot";
import type { ProgressRepository, SaveResult } from "@/features/progress/model/ProgressRepository";
import { EMPTY_PROGRESS, type ProgressSnapshot } from "@/features/progress/model/ProgressSnapshot";

export const PROGRESS_STORAGE_KEY = "aleflab:progress";

/** The part of the Web Storage API this repository needs; injected for testability. */
export type KeyValueStorage = Pick<Storage, "getItem" | "setItem">;

export class LocalStorageProgressRepository implements ProgressRepository {
  constructor(private readonly storage: KeyValueStorage) {}

  load(): ProgressSnapshot {
    const stored = this.readStoredText();
    if (stored === null) return EMPTY_PROGRESS;
    return parseProgressSnapshot(parseJson(stored));
  }

  save(snapshot: ProgressSnapshot): SaveResult {
    try {
      this.storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(snapshot));
      return { ok: true };
    } catch {
      // Private mode, disabled storage or a full quota: the UI decides what to tell the user.
      return { ok: false, reason: "storage-unavailable" };
    }
  }

  private readStoredText(): string | null {
    try {
      return this.storage.getItem(PROGRESS_STORAGE_KEY);
    } catch {
      return null;
    }
  }
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
