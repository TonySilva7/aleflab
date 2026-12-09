import type { Card } from "@/features/flashcards/model/Card";
import type { MistakesRepository } from "@/features/flashcards/model/MistakesRepository";
import { parseMistakeCards } from "@/features/flashcards/model/parseMistakeCards";
import type { SaveResult } from "@/features/progress/model/ProgressRepository";
import type { KeyValueStorage } from "./LocalStorageProgressRepository";

export const MISTAKES_STORAGE_KEY = "aleflab:mistakes";

const STORAGE_FORMAT_VERSION = 1;

export class LocalStorageMistakesRepository implements MistakesRepository {
  constructor(private readonly storage: KeyValueStorage) {}

  load(): readonly Card[] {
    const stored = this.readStoredText();
    if (stored === null) return [];
    return parseMistakeCards(cardsOf(parseJson(stored)));
  }

  save(cards: readonly Card[]): SaveResult {
    try {
      this.storage.setItem(
        MISTAKES_STORAGE_KEY,
        JSON.stringify({ version: STORAGE_FORMAT_VERSION, cards }),
      );
      return { ok: true };
    } catch {
      // Private mode, disabled storage or a full quota: the UI decides what to tell the user.
      return { ok: false, reason: "storage-unavailable" };
    }
  }

  private readStoredText(): string | null {
    try {
      return this.storage.getItem(MISTAKES_STORAGE_KEY);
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

function cardsOf(stored: unknown): unknown {
  if (typeof stored !== "object" || stored === null) return null;
  if (!("version" in stored) || stored.version !== STORAGE_FORMAT_VERSION) return null;
  return "cards" in stored ? stored.cards : null;
}
