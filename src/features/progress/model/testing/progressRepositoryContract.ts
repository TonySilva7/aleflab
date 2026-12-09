import { describe, expect, it } from "vitest";
import type { ProgressRepository } from "../ProgressRepository";
import { EMPTY_PROGRESS } from "../ProgressSnapshot";
import { aCardProgress, aSnapshotOf } from "./aCardProgress";

/** Behavior every ProgressRepository implementation must honor (Liskov). */
export function describeProgressRepositoryContract(
  name: string,
  createRepository: () => ProgressRepository,
): void {
  describe(`${name} (ProgressRepository contract)`, () => {
    it("loads an empty snapshot when nothing was saved", () => {
      expect(createRepository().load()).toEqual(EMPTY_PROGRESS);
    });

    it("loads what was saved", () => {
      const repository = createRepository();
      const snapshot = aSnapshotOf(aCardProgress({ cardId: "a", box: 3, right: 2 }));

      repository.save(snapshot);

      expect(repository.load()).toEqual(snapshot);
    });

    it("reports a successful save", () => {
      expect(createRepository().save(aSnapshotOf())).toEqual({ ok: true });
    });

    it("replaces the previous snapshot on save", () => {
      const repository = createRepository();
      repository.save(aSnapshotOf(aCardProgress({ cardId: "a" })));

      repository.save(aSnapshotOf(aCardProgress({ cardId: "b" })));

      expect(Object.keys(repository.load().cards)).toEqual(["b"]);
    });
  });
}
