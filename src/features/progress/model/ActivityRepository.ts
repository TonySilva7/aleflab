import type { ActivityLog } from "./ActivityLog";
import type { SaveResult } from "./ProgressRepository";

export interface ActivityRepository {
  /** Never fails: missing or corrupted data yields an empty log. */
  load(): ActivityLog;
  save(log: ActivityLog): SaveResult;
}
