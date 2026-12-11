import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Flowchart } from "../model/Flowchart";
import type { FlowchartCase } from "../model/FlowchartCase";
import { useFlowchartCaseViewModel } from "./useFlowchartCaseViewModel";

const flowchart: Flowchart = {
  id: "f",
  title: "T",
  description: "D",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Comece", next: "q" },
    { id: "q", kind: "question", text: "Tem vogal?", yes: "a", no: "b" },
    { id: "a", kind: "end", text: "Resultado A" },
    { id: "b", kind: "end", text: "Resultado B" },
  ],
};
const cases: readonly FlowchartCase[] = [
  {
    id: "c1",
    label: "Caso 1",
    hebrew: "x",
    steps: [
      { nodeId: "start", choice: "next", why: "Começa aqui." },
      { nodeId: "q", choice: "yes", why: "Há uma vogal." },
    ],
  },
];

describe("useFlowchartCaseViewModel", () => {
  it("starts with no example chosen and nothing shown", () => {
    const { result } = renderHook(() => useFlowchartCaseViewModel(flowchart, cases));

    expect(result.current.chosen).toBeUndefined();
    expect(result.current.shownSteps).toEqual([]);
    expect(result.current.isComplete).toBe(false);
  });

  it("shows the first step when an example is chosen, with the question, the answer and why", () => {
    const { result } = renderHook(() => useFlowchartCaseViewModel(flowchart, cases));

    act(() => result.current.select("c1"));

    expect(result.current.chosen?.label).toBe("Caso 1");
    expect(result.current.shownSteps).toEqual([
      { question: "Comece", answer: "Continuar", choice: "next", why: "Começa aqui." },
    ]);
    expect(result.current.result).toBeUndefined();
  });

  it("shows one more step each time, and the result only after the last one", () => {
    const { result } = renderHook(() => useFlowchartCaseViewModel(flowchart, cases));
    act(() => result.current.select("c1"));

    act(() => result.current.showNext());

    expect(result.current.shownSteps.map((step) => step.answer)).toEqual(["Continuar", "Sim"]);
    expect(result.current.isComplete).toBe(true);
    expect(result.current.result?.text).toBe("Resultado A");
  });

  it("does not show more steps than the example has", () => {
    const { result } = renderHook(() => useFlowchartCaseViewModel(flowchart, cases));
    act(() => result.current.select("c1"));

    act(() => result.current.showNext());
    act(() => result.current.showNext());

    expect(result.current.shownSteps).toHaveLength(2);
  });

  it("can show all the steps at once, and forget the example", () => {
    const { result } = renderHook(() => useFlowchartCaseViewModel(flowchart, cases));
    act(() => result.current.select("c1"));

    act(() => result.current.showAll());
    expect(result.current.isComplete).toBe(true);

    act(() => result.current.clear());
    expect(result.current.chosen).toBeUndefined();
    expect(result.current.shownSteps).toEqual([]);
  });
});
