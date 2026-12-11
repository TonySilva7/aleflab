import { describe, expect, it } from "vitest";
import type { Flowchart } from "./Flowchart";
import { layoutOpenTree, type MapBranchItem, type MapStepItem } from "./mapLayout";
import { expandedTree } from "./treeView";
import { followChoices, startWalkthrough } from "./walkthrough";

const flowchart: Flowchart = {
  id: "t",
  title: "T",
  description: "D",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Comece", next: "q1" },
    { id: "q1", kind: "question", text: "Primeira?", yes: "q2", no: "end-no" },
    { id: "q2", kind: "question", text: "Segunda?", yes: "end-a", no: "end-b" },
    { id: "end-a", kind: "end", text: "A" },
    { id: "end-b", kind: "end", text: "B" },
    { id: "end-no", kind: "end", text: "N" },
  ],
};

const layoutAfter = (choices: Parameters<typeof followChoices>[1]) => {
  const tree = expandedTree(followChoices(flowchart, choices));
  if (!tree) throw new Error("no tree");
  return layoutOpenTree(tree);
};
const steps = (items: readonly { type: string }[]) =>
  items.filter((item): item is MapStepItem => item.type === "step");
const branches = (items: readonly { type: string }[]) =>
  items.filter((item): item is MapBranchItem => item.type === "branch");

describe("layoutOpenTree", () => {
  it("starts with one step and its only way out closed, right below it", () => {
    const tree = expandedTree(startWalkthrough(flowchart));
    const layout = layoutOpenTree(tree!);

    expect(steps(layout.items)).toEqual([{ type: "step", id: "start", depth: 0, isCurrent: true }]);
    expect(branches(layout.items)).toMatchObject([
      { choice: "next", isOpen: false, placement: "below-only" },
    ]);
    expect(layout.hasWaysOutBelow).toBe(true);
  });

  it("puts each step walked one line below the one before it", () => {
    const layout = layoutAfter(["next", "yes"]);

    expect(steps(layout.items).map((step) => [step.id, step.depth])).toEqual([
      ["start", 0],
      ["q1", 1],
      ["q2", 2],
    ]);
    expect(layout.lastDepth).toBe(2);
  });

  it("puts the branch that was taken on the line down, and the other one beside it", () => {
    const layout = layoutAfter(["next", "yes"]);

    const atQ1 = branches(layout.items).filter((branch) => branch.parentId === "q1");
    expect(atQ1.map((branch) => [branch.choice, branch.isOpen, branch.placement])).toEqual([
      ["yes", true, "taken"],
      ["no", false, "beside"],
    ]);
  });

  it("puts the two ways out of the current question side by side below it", () => {
    const layout = layoutAfter(["next", "yes"]);

    const atQ2 = branches(layout.items).filter((branch) => branch.parentId === "q2");
    expect(atQ2.map((branch) => [branch.choice, branch.placement])).toEqual([
      ["yes", "below-first"],
      ["no", "below-second"],
    ]);
  });

  it("needs no room below a result", () => {
    const layout = layoutAfter(["next", "no"]);

    expect(layout.hasWaysOutBelow).toBe(false);
    expect(layout.lastDepth).toBe(2);
  });

  it("lists items in reading order: a step, its branches, and what each one opened", () => {
    const layout = layoutAfter(["next"]);

    expect(
      layout.items.map((item) =>
        item.type === "step" ? item.id : `${item.parentId}:${item.choice}`,
      ),
    ).toEqual(["start", "start:next", "q1", "q1:yes", "q1:no"]);
  });
});
