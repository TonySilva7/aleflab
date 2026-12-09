import { describe, expect, it } from "vitest";
import type { Flowchart } from "./Flowchart";
import { findFlowchartProblems } from "./flowchartChecks";

const valid: Flowchart = {
  id: "f",
  title: "T",
  description: "D",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Begin", next: "q" },
    { id: "q", kind: "question", text: "Question?", yes: "a", no: "end" },
    { id: "a", kind: "action", text: "Do it", next: "end" },
    { id: "end", kind: "end", text: "Done" },
  ],
};

describe("findFlowchartProblems", () => {
  it("accepts a well formed flowchart", () => {
    expect(findFlowchartProblems(valid)).toEqual([]);
  });

  it("reports an arrow to a step that does not exist", () => {
    const broken = {
      ...valid,
      nodes: valid.nodes.map((node) => (node.id === "a" ? { ...node, next: "nowhere" } : node)),
    };

    expect(findFlowchartProblems(broken)).toContain('"a" points to missing "nowhere"');
  });

  it("reports a missing start", () => {
    expect(findFlowchartProblems({ ...valid, startId: "x" })).toContain('start "x" does not exist');
  });

  it("reports a question without both answers", () => {
    const broken = {
      ...valid,
      nodes: valid.nodes.map((node) => (node.id === "q" ? { ...node, no: undefined } : node)),
    };

    expect(findFlowchartProblems(broken)).toContain('question "q" needs yes and no');
  });

  it("reports a step with nowhere to go", () => {
    const broken = {
      ...valid,
      nodes: valid.nodes.map((node) => (node.id === "a" ? { ...node, next: undefined } : node)),
    };

    expect(findFlowchartProblems(broken)).toContain('"a" has nowhere to go');
  });

  it("reports a step that cannot be reached", () => {
    const extra = {
      ...valid,
      nodes: [...valid.nodes, { id: "lost", kind: "end" as const, text: "Lost" }],
    };

    expect(findFlowchartProblems(extra)).toContain('"lost" cannot be reached');
  });
});
