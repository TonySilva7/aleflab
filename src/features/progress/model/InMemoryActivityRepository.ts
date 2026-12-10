import { EMPTY_ACTIVITY, type ActivityLog } from "./ActivityLog";
import type { ActivityRepository } from "./ActivityRepository";
import type { SaveResult } from "./ProgressRepository";

/** Reference implementation; also the test double for ViewModels. */
export class InMemoryActivityRepository implements ActivityRepository {
  private log: ActivityLog = EMPTY_ACTIVITY;

  load(): ActivityLog {
    return this.log;
  }

  save(log: ActivityLog): SaveResult {
    this.log = log;
    return { ok: true };
  }
}
