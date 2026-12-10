import { useContext } from "react";
import { ClockContext } from "@/shared/hooks/ClockContext";
import { recordQuizResult, recordStudyDay, type QuizResult } from "../model/ActivityLog";
import { ActivityRepositoryContext } from "./ActivityRepositoryContext";

export interface ActivityRecorder {
  recordStudy(): void;
  recordQuiz(result: Omit<QuizResult, "at">): void;
}

const NOTHING_RECORDED: ActivityRecorder = {
  recordStudy: () => undefined,
  recordQuiz: () => undefined,
};

/**
 * Lets a screen note what the learner did. Recording is a side feature: a screen that is used
 * without the activity provider (or whose storage fails) keeps working, only without a history.
 */
export function useActivityRecorder(): ActivityRecorder {
  const repository = useContext(ActivityRepositoryContext);
  const clock = useContext(ClockContext);
  if (!repository || !clock) return NOTHING_RECORDED;
  return {
    recordStudy: () => void repository.save(recordStudyDay(repository.load(), clock.now())),
    recordQuiz: (result) =>
      void repository.save(recordQuizResult(repository.load(), result, clock.now())),
  };
}
