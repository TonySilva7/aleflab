/** Local midnight, `days` days after the day of `now`. */
export function startOfDayAfter(now: Date, days: number): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
}
