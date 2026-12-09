import type { Clock } from "@/shared/lib/Clock";

export const systemClock: Clock = {
  now: () => new Date(),
};
