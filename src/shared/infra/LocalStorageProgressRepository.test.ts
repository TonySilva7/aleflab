import { describe, expect, it } from "vitest";
import { EMPTY_PROGRESS } from "@/features/progress/model/ProgressSnapshot";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { describeProgressRepositoryContract } from "@/features/progress/model/testing/progressRepositoryContract";
import {
  LocalStorageProgressRepository,
  PROGRESS_STORAGE_KEY,
  type KeyValueStorage,
} from "./LocalStorageProgressRepository";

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

describeProgressRepositoryContract("LocalStorageProgressRepository", () => {
  return new LocalStorageProgressRepository(new MemoryStorage());
});

describe("LocalStorageProgressRepository", () => {
  it("stores progress under the aleflab: prefix", () => {
    const storage = new MemoryStorage();

    new LocalStorageProgressRepository(storage).save(aSnapshotOf(aCardProgress()));

    expect(PROGRESS_STORAGE_KEY.startsWith("aleflab:")).toBe(true);
    expect(storage.getItem(PROGRESS_STORAGE_KEY)).not.toBeNull();
  });

  it("recovers an empty snapshot when the stored text is not JSON", () => {
    const storage = new MemoryStorage({ [PROGRESS_STORAGE_KEY]: "{broken" });

    expect(new LocalStorageProgressRepository(storage).load()).toEqual(EMPTY_PROGRESS);
  });

  it("recovers an empty snapshot when the stored JSON has the wrong shape", () => {
    const storage = new MemoryStorage({ [PROGRESS_STORAGE_KEY]: '{"version":1,"cards":"oops"}' });

    expect(new LocalStorageProgressRepository(storage).load()).toEqual(EMPTY_PROGRESS);
  });

  it("loads an empty snapshot when storage cannot be read", () => {
    expect(new LocalStorageProgressRepository(unavailableStorage).load()).toEqual(EMPTY_PROGRESS);
  });

  it("reports storage-unavailable when saving fails", () => {
    const result = new LocalStorageProgressRepository(unavailableStorage).save(aSnapshotOf());

    expect(result).toEqual({ ok: false, reason: "storage-unavailable" });
  });
});
