import { describe, expect, it } from "vitest";
import { findCaseProblems, findFlowchartProblems } from "@/features/flowcharts/model/flowchartChecks";
import { currentNode, followChoices } from "@/features/flowcharts/model/walkthrough";
import { dageshVerdicts } from "@/features/hebrew/model/dagesh";
import { FLOWCHARTS, findFlowchartCases } from ".";

describe.each(FLOWCHARTS)("flowchart $id", (flowchart) => {
  it("has no dangling arrows, dead ends or unreachable steps", () => {
    expect(findFlowchartProblems(flowchart)).toEqual([]);
  });
});

it("has unique ids", () => {
  const ids = FLOWCHARTS.map((flowchart) => flowchart.id);

  expect(new Set(ids).size).toBe(ids.length);
});

describe("worked examples of the dagesh flowchart", () => {
  const flowchart = FLOWCHARTS.find((candidate) => candidate.id === "dagesh-kind")!;
  const cases = findFlowchartCases("dagesh-kind");

  it("offers examples for every way the flowchart can end", () => {
    const endings = cases.map((example) => currentNode(followChoices(flowchart, example.steps.map((step) => step.choice)))?.id);

    expect(new Set(endings)).toEqual(new Set(["forte-other", "forte-vowel", "leve-sheva", "leve-start"]));
  });

  it.each(cases)("$id follows the arrows of the flowchart and ends at a result", (example) => {
    expect(findCaseProblems(flowchart, example.steps)).toEqual([]);
  });

  it.each(cases)("$id ends at the answer that the dagesh rules give", (example) => {
    const [verdict] = dageshVerdicts(example.hebrew, { previousWord: example.previousHebrew });
    const end = currentNode(followChoices(flowchart, example.steps.map((step) => step.choice)));

    expect(end?.id.startsWith(verdict.kind)).toBe(true);
  });

  it("has no case for a flowchart that has none", () => {
    expect(findFlowchartCases("syllable-division")).toEqual([]);
  });
});
