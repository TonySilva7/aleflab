import { describe, expect, it } from "vitest";
import { startOfDayAfter } from "./startOfDayAfter";

describe("startOfDayAfter", () => {
  it("returns local midnight of the following day, whatever the time of day", () => {
    const lateEvening = new Date(2026, 0, 10, 21, 30);

    expect(startOfDayAfter(lateEvening, 1)).toEqual(new Date(2026, 0, 11, 0, 0));
  });

  it("crosses month boundaries", () => {
    expect(startOfDayAfter(new Date(2026, 0, 31, 12), 2)).toEqual(new Date(2026, 1, 2, 0, 0));
  });
});
