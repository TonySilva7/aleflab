import { describe, expect, it } from "vitest";
import { MISTAKES_DECK_ID } from "@/features/flashcards/model/mistakesDeck";
import { aCard } from "@/features/flashcards/model/testing/builders";
import { describeMistakesRepositoryContract } from "@/features/flashcards/model/testing/mistakesRepositoryContract";
import type { KeyValueStorage } from "./LocalStorageProgressRepository";
import {
  LocalStorageMistakesRepository,
  MISTAKES_STORAGE_KEY,
} from "./LocalStorageMistakesRepository";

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

describeMistakesRepositoryContract(
  "LocalStorageMistakesRepository",
  () => new LocalStorageMistakesRepository(new MemoryStorage()),
);

describe("LocalStorageMistakesRepository", () => {
  it("stores the cards under the aleflab: prefix", () => {
    const storage = new MemoryStorage();

    new LocalStorageMistakesRepository(storage).save([
      aCard({ id: "mistake-a", deckId: MISTAKES_DECK_ID }),
    ]);

    expect(MISTAKES_STORAGE_KEY.startsWith("aleflab:")).toBe(true);
    expect(storage.getItem(MISTAKES_STORAGE_KEY)).not.toBeNull();
  });

  it.each(["{broken", '{"version":1,"cards":"oops"}', '{"version":9,"cards":[]}', "null"])(
    "recovers no cards from %s",
    (stored) => {
      const storage = new MemoryStorage({ [MISTAKES_STORAGE_KEY]: stored });

      expect(new LocalStorageMistakesRepository(storage).load()).toEqual([]);
    },
  );

  it("loads no cards when storage cannot be read", () => {
    expect(new LocalStorageMistakesRepository(unavailableStorage).load()).toEqual([]);
  });

  it("reports storage-unavailable when saving fails", () => {
    expect(new LocalStorageMistakesRepository(unavailableStorage).save([])).toEqual({
      ok: false,
      reason: "storage-unavailable",
    });
  });
});
