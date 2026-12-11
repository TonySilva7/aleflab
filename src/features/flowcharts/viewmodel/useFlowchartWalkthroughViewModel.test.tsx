import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { ClockContext } from "@/shared/hooks/ClockContext";
import { InMemoryActivityRepository } from "@/features/progress/model/InMemoryActivityRepository";
import { ActivityRepositoryContext } from "@/features/progress/viewmodel/ActivityRepositoryContext";
import type { Flowchart } from "../model/Flowchart";
import { useFlowchartWalkthroughViewModel } from "./useFlowchartWalkthroughViewModel";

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

const setup = () => renderHook(() => useFlowchartWalkthroughViewModel(flowchart));

describe("useFlowchartWalkthroughViewModel", () => {
  it("starts at the first step, with the map closed and no way back", () => {
    const { result } = setup();

    expect(result.current.node?.text).toBe("Comece");
    expect(result.current.stepNumber).toBe(1);
    expect(result.current.canGoBack).toBe(false);
    expect(result.current.map?.lastDepth).toBe(0);
    expect(result.current.isFinished).toBe(false);
  });

  it("opens a branch and moves on to the step it leads to", () => {
    const { result } = setup();

    act(() => result.current.toggleBranch(0, "next"));

    expect(result.current.node?.text).toBe("Tem vogal?");
    expect(result.current.stepNumber).toBe(2);
    expect(result.current.map?.lastDepth).toBe(1);
    expect(result.current.canGoBack).toBe(true);
  });

  it("reaches a result", () => {
    const { result } = setup();

    act(() => result.current.toggleBranch(0, "next"));
    act(() => result.current.toggleBranch(1, "no"));

    expect(result.current.isFinished).toBe(true);
    expect(result.current.node?.text).toBe("Resultado B");
  });

  it("closes a branch that was taken, or changes to the other one", () => {
    const { result } = setup();
    act(() => result.current.toggleBranch(0, "next"));
    act(() => result.current.toggleBranch(1, "yes"));

    act(() => result.current.toggleBranch(1, "no"));
    expect(result.current.node?.text).toBe("Resultado B");

    act(() => result.current.toggleBranch(1, "no"));
    expect(result.current.node?.text).toBe("Tem vogal?");
  });

  it("goes back one step and can start over", () => {
    const { result } = setup();
    act(() => result.current.toggleBranch(0, "next"));
    act(() => result.current.toggleBranch(1, "yes"));

    act(() => result.current.goBack());
    expect(result.current.node?.text).toBe("Tem vogal?");

    act(() => result.current.restart());
    expect(result.current.node?.text).toBe("Comece");
    expect(result.current.canGoBack).toBe(false);
  });

  it("counts reaching a result as a day of study, and only then", () => {
    const activity = new InMemoryActivityRepository();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <ClockContext value={{ now: () => new Date(2026, 2, 10, 9) }}>
        <ActivityRepositoryContext value={activity}>{children}</ActivityRepositoryContext>
      </ClockContext>
    );
    const { result } = renderHook(() => useFlowchartWalkthroughViewModel(flowchart), { wrapper });

    act(() => result.current.toggleBranch(0, "next"));
    expect(activity.load().studyDays).toEqual([]);
    act(() => result.current.toggleBranch(1, "yes"));

    expect(activity.load().studyDays).toEqual(["2026-03-10"]);
  });
});
