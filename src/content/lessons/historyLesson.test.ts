import { describe, expect, it } from "vitest";
import { HISTORY_LESSON } from "./level1Lessons";

describe("HISTORY_LESSON", () => {
  const table = HISTORY_LESSON.blocks.find((block) => block.type === "table");

  it("has a timeline in which every fact has a date and the section of the book it comes from", () => {
    expect(table?.type === "table" && table.rows.length).toBe(5);
    expect(table?.type === "table" && table.rows.every(([when, what, source]) => when.length > 0 && what.length > 40 && /^Gesenius, §\d+$/.test(source))).toBe(true);
  });

  it("warns that the dates are the ones of a book of 1910", () => {
    const warning = HISTORY_LESSON.blocks.find((block) => block.type === "callout");

    expect(warning?.type === "callout" && warning.text).toContain("1910");
  });

  it("cites its source and never points to a class", () => {
    expect(HISTORY_LESSON.references).toEqual(["Gesenius' Hebrew Grammar, §2 e §7"]);
    expect(JSON.stringify(HISTORY_LESSON).toLowerCase()).not.toMatch(/da aula|como vimos/);
  });
});
