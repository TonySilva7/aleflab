import {
  ACTIVITY_LOG_VERSION,
  EMPTY_ACTIVITY,
  type ActivityLog,
  type QuizResult,
} from "./ActivityLog";

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const isCount = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 0;

function parseResult(value: unknown): QuizResult | null {
  if (!isRecord(value)) return null;
  const { quizId, correct, total, at } = value;
  if (
    typeof quizId !== "string" ||
    quizId === "" ||
    !isCount(correct) ||
    !isCount(total) ||
    correct > total
  )
    return null;
  if (typeof at !== "string" || Number.isNaN(Date.parse(at))) return null;
  return { quizId, correct, total, at };
}

/** Validates untrusted data (parsed from storage); invalid days and results are dropped, valid ones are kept. */
export function parseActivityLog(raw: unknown): ActivityLog {
  if (!isRecord(raw) || raw.version !== ACTIVITY_LOG_VERSION) return EMPTY_ACTIVITY;
  const days = Array.isArray(raw.studyDays) ? raw.studyDays : [];
  const results = Array.isArray(raw.quizResults) ? raw.quizResults : [];
  return {
    version: ACTIVITY_LOG_VERSION,
    studyDays: [
      ...new Set(days.filter((day): day is string => typeof day === "string" && DAY_KEY.test(day))),
    ],
    quizResults: results.flatMap((result) => parseResult(result) ?? []),
  };
}
