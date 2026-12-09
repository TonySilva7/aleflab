import { describe, expect, it } from "vitest";
import { findFlowchartProblems } from "@/features/flowcharts/model/flowchartChecks";
import { FLOWCHARTS } from ".";

describe.each(FLOWCHARTS)("flowchart $id", (flowchart) => {
  it("has no dangling arrows, dead ends or unreachable steps", () => {
    expect(findFlowchartProblems(flowchart)).toEqual([]);
  });
});

it("has unique ids", () => {
  const ids = FLOWCHARTS.map((flowchart) => flowchart.id);

  expect(new Set(ids).size).toBe(ids.length);
});
