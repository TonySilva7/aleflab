import type { ProgressSnapshot } from "./ProgressSnapshot";

export type SaveResult =
  { readonly ok: true } | { readonly ok: false; readonly reason: "storage-unavailable" };

export interface ProgressReader {
  /** Never fails: missing or corrupted data yields an empty snapshot. */
  load(): ProgressSnapshot;
}

export interface ProgressWriter {
  save(snapshot: ProgressSnapshot): SaveResult;
}

export interface ProgressRepository extends ProgressReader, ProgressWriter {}
