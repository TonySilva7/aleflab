import { describe, expect, it } from "vitest";
import { findCaseProblems } from "@/features/flowcharts/model/flowchartChecks";
import { currentNode, followChoices } from "@/features/flowcharts/model/walkthrough";
import { FLOWCHARTS, findFlowchartCases } from ".";
import { PREPOSITION_CLASSIFICATION, PREPOSITION_ENDING_NODE } from "./prepositionCases";

const flowchart = FLOWCHARTS.find((candidate) => candidate.id === "inseparable-prepositions")!;
const cases = findFlowchartCases("inseparable-prepositions");
const endOf = (steps: (typeof cases)[number]["steps"]) =>
  currentNode(followChoices(flowchart, steps.map((step) => step.choice)))?.id;

describe("worked examples of the inseparable prepositions flowchart", () => {
  it("offers real words for the ways the flowchart can end that the passages of Genesis have", () => {
    const endings = new Set(cases.map((example) => endOf(example.steps)));

    for (const ending of ["normal", "hiriq", "article", "root", "none"]) expect(endings).toContain(ending);
  });

  it("includes words that begin with the vav (“e”) before the preposition, which make the flowchart go around", () => {
    const afterVav = cases.filter((example) => example.steps.some((step) => step.nodeId === "take-vav"));

    expect(afterVav.length).toBeGreaterThan(0);
    for (const example of afterVav) expect(["normal", "hiriq", "mirror", "article"]).toContain(endOf(example.steps));
  });

  it.each(cases)("$id follows the arrows of the flowchart and ends at a result", (example) => {
    expect(findCaseProblems(flowchart, example.steps)).toEqual([]);
  });

  it.each(cases)("$id ends where the analysis of the word says it should", (example) => {
    const classification = PREPOSITION_CLASSIFICATION.get(example.id);

    expect(classification).toBeDefined();
    expect(endOf(example.steps)).toBe(PREPOSITION_ENDING_NODE[classification!]);
  });

  it("gives every example its Hebrew word and a reason for each answer", () => {
    for (const example of cases) {
      expect(example.hebrew.length).toBeGreaterThan(0);
      for (const step of example.steps) expect(step.why.length).toBeGreaterThan(0);
    }
  });
});
