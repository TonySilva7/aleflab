export interface QuizResult {
  readonly quizId: string;
  readonly correct: number;
  readonly total: number;
  /** When the quiz was finished, as an ISO 8601 date-time string. */
  readonly at: string;
}

/** What the learner did and when: the days of study and the quiz results. */
export interface ActivityLog {
  readonly version: 1;
  /** Local days with study, as "YYYY-MM-DD", in no particular order. */
  readonly studyDays: readonly string[];
  readonly quizResults: readonly QuizResult[];
}

export const ACTIVITY_LOG_VERSION = 1;

export const EMPTY_ACTIVITY: ActivityLog = {
  version: ACTIVITY_LOG_VERSION,
  studyDays: [],
  quizResults: [],
};

const pad = (value: number): string => String(value).padStart(2, "0");

/** The local calendar day of a moment, for instance "2026-12-09". */
export function localDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The log with the day of `now` counted as a day of study. */
export function recordStudyDay(log: ActivityLog, now: Date): ActivityLog {
  const day = localDateKey(now);
  return log.studyDays.includes(day) ? log : { ...log, studyDays: [...log.studyDays, day] };
}

/** The log with the quiz result added; finishing a quiz also counts as a day of study. */
export function recordQuizResult(
  log: ActivityLog,
  result: Omit<QuizResult, "at">,
  now: Date,
): ActivityLog {
  const withDay = recordStudyDay(log, now);
  return {
    ...withDay,
    quizResults: [...withDay.quizResults, { ...result, at: now.toISOString() }],
  };
}

/**
 * Days in a row with study, counting back from today. If the learner has not studied yet today,
 * the streak still counts up to yesterday, so it only breaks after a whole day without study.
 */
export function currentStreak(log: ActivityLog, today: Date): number {
  const days = new Set(log.studyDays);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!days.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(localDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function resultsOf(log: ActivityLog, quizId: string): readonly QuizResult[] {
  return log.quizResults.filter((result) => result.quizId === quizId);
}

/** The best score of a quiz as a percentage, or undefined if it was never finished. */
export function bestPercent(log: ActivityLog, quizId: string): number | undefined {
  const percents = resultsOf(log, quizId).map((result) =>
    result.total === 0 ? 0 : Math.round((result.correct / result.total) * 100),
  );
  return percents.length === 0 ? undefined : Math.max(...percents);
}
