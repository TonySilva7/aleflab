import { EMPTY_ACTIVITY, type ActivityLog } from "@/features/progress/model/ActivityLog";
import type { ActivityRepository } from "@/features/progress/model/ActivityRepository";
import { parseActivityLog } from "@/features/progress/model/parseActivityLog";
import type { SaveResult } from "@/features/progress/model/ProgressRepository";
import type { KeyValueStorage } from "./LocalStorageProgressRepository";

export const ACTIVITY_STORAGE_KEY = "aleflab:activity";

export class LocalStorageActivityRepository implements ActivityRepository {
  constructor(private readonly storage: KeyValueStorage) {}

  load(): ActivityLog {
    const stored = this.readStoredText();
    return stored === null ? EMPTY_ACTIVITY : parseActivityLog(parseJson(stored));
  }

  save(log: ActivityLog): SaveResult {
    try {
      this.storage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(log));
      return { ok: true };
    } catch {
      // Private mode, disabled storage or a full quota: the caller decides what to do.
      return { ok: false, reason: "storage-unavailable" };
    }
  }

  private readStoredText(): string | null {
    try {
      return this.storage.getItem(ACTIVITY_STORAGE_KEY);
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
