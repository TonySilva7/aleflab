import { describe, expect, it } from "vitest";
import { ratingForKey, shortcutKeyFor } from "./ratingLabels";

describe("rating shortcuts", () => {
  it.each([
    ["1", "again"],
    ["2", "hard"],
    ["3", "good"],
    ["4", "easy"],
  ])("key %s rates '%s'", (key, rating) => {
    expect(ratingForKey(key)).toBe(rating);
  });

  it.each(["0", "5", "a", " ", "Enter"])("key %j does not rate", (key) => {
    expect(ratingForKey(key)).toBeUndefined();
  });

  it("shows the key that triggers each rating", () => {
    expect(shortcutKeyFor("good")).toBe("3");
  });
});
