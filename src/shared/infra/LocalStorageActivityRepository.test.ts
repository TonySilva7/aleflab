import { describe, expect, it } from "vitest";
import { EMPTY_ACTIVITY, recordStudyDay } from "@/features/progress/model/ActivityLog";
import { describeActivityRepositoryContract } from "@/features/progress/model/testing/activityRepositoryContract";
import {
  ACTIVITY_STORAGE_KEY,
  LocalStorageActivityRepository,
} from "./LocalStorageActivityRepository";
import type { KeyValueStorage } from "./LocalStorageProgressRepository";

class MemoryStorage implements KeyValueStorage {
  private readonly items = new Map<string, string>();

  constructor(initial: Record<string, string> = {}) {
    Object.entries(initial).forEach(([key, value]) => this.items.set(key, value));
  }

  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.items.set(key, value);
  }
}

const unavailableStorage: KeyValueStorage = {
  getItem: () => {
    throw new Error("storage is disabled");
  },
  setItem: () => {
    throw new Error("quota exceeded");
  },
};

describeActivityRepositoryContract(
  "LocalStorageActivityRepository",
  () => new LocalStorageActivityRepository(new MemoryStorage()),
);

describe("LocalStorageActivityRepository", () => {
  it("stores the log under the aleflab: prefix", () => {
    const storage = new MemoryStorage();

    new LocalStorageActivityRepository(storage).save(
      recordStudyDay(EMPTY_ACTIVITY, new Date(2026, 2, 10)),
    );

    expect(ACTIVITY_STORAGE_KEY.startsWith("aleflab:")).toBe(true);
    expect(storage.getItem(ACTIVITY_STORAGE_KEY)).not.toBeNull();
  });

  it.each(["{broken", '{"version":9}', "null"])("recovers an empty log from %s", (stored) => {
    const storage = new MemoryStorage({ [ACTIVITY_STORAGE_KEY]: stored });

    expect(new LocalStorageActivityRepository(storage).load()).toEqual(EMPTY_ACTIVITY);
  });

  it("loads an empty log when storage cannot be read, and reports a failed save", () => {
    const repository = new LocalStorageActivityRepository(unavailableStorage);

    expect(repository.load()).toEqual(EMPTY_ACTIVITY);
    expect(repository.save(EMPTY_ACTIVITY)).toEqual({ ok: false, reason: "storage-unavailable" });
  });
});
