import type { ProgressRepository, SaveResult } from "./ProgressRepository";
import { EMPTY_PROGRESS, type ProgressSnapshot } from "./ProgressSnapshot";

/** Reference implementation; also the test double for ViewModels. */
export class InMemoryProgressRepository implements ProgressRepository {
  private snapshot: ProgressSnapshot = EMPTY_PROGRESS;

  load(): ProgressSnapshot {
    return this.snapshot;
  }

  save(snapshot: ProgressSnapshot): SaveResult {
    this.snapshot = snapshot;
    return { ok: true };
  }
}
