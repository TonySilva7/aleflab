import { useState } from "react";
import { useMistakesRepository } from "@/features/flashcards/viewmodel/MistakesRepositoryContext";
import { EMPTY_ACTIVITY } from "../model/ActivityLog";
import { EMPTY_PROGRESS } from "../model/ProgressSnapshot";
import { useActivityRepository } from "./ActivityRepositoryContext";
import { useProgressRepository } from "./ProgressRepositoryContext";

/** Where the "start over" flow is: nothing asked, waiting for the answer, done, or failed. */
export type ResetStatus = "idle" | "confirming" | "done" | "failed";

/**
 * Wipes everything the learner did (cards, "Meus erros", study days and quiz scores) after an
 * explicit confirmation. The repositories are saved empty, so the same code works for any storage.
 */
export function useResetProgressViewModel(onReset: () => void) {
  const progress = useProgressRepository();
  const mistakes = useMistakesRepository();
  const activity = useActivityRepository();
  const [status, setStatus] = useState<ResetStatus>("idle");

  const confirm = () => {
    const results = [
      progress.save(EMPTY_PROGRESS),
      mistakes.save([]),
      activity.save(EMPTY_ACTIVITY),
    ];
    const hasFailed = results.some((result) => !result.ok);
    setStatus(hasFailed ? "failed" : "done");
    onReset();
  };

  return {
    status,
    ask: () => setStatus("confirming"),
    cancel: () => setStatus("idle"),
    confirm,
  };
}
