import { describe, expect, it } from "vitest";
import type { Flowchart } from "./Flowchart";
import { expandedTree, summaryOf, type TreeNodeView } from "./treeView";
import { chooseAt, followChoices, startWalkthrough, toggleBranch } from "./walkthrough";

const flowchart: Flowchart = {
  id: "t",
  title: "T",
  description: "D",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Comece", next: "q1" },
    { id: "q1", kind: "question", text: "Primeira?", yes: "q2", no: "end-no" },
    { id: "q2", kind: "question", text: "Segunda?", yes: "end-a", no: "end-b" },
    { id: "end-a", kind: "end", text: "A. Detalhe." },
    { id: "end-b", kind: "end", text: "B" },
    { id: "end-no", kind: "end", text: "Não" },
  ],
};

const chosenChild = (node: TreeNodeView | undefined) =>
  node?.branches.find((branch) => branch.isChosen)?.child;

describe("expandedTree", () => {
  it("starts with only the first step, with its one way out closed", () => {
    const tree = expandedTree(startWalkthrough(flowchart));

    expect(tree).toMatchObject({ id: "start", pathIndex: 0, isCurrent: true });
    expect(tree?.branches).toEqual([{ choice: "next", isChosen: false, child: undefined }]);
  });

  it("opens only the branch that was taken, and leaves the other one closed", () => {
    const tree = expandedTree(followChoices(flowchart, ["next", "yes"]));
    const question = chosenChild(tree);

    expect(question?.id).toBe("q1");
    expect(question?.branches.map((branch) => [branch.choice, branch.isChosen])).toEqual([
      ["yes", true],
      ["no", false],
    ]);
    expect(question?.branches[1].child).toBeUndefined();
    expect(question?.isCurrent).toBe(false);
    expect(chosenChild(question)?.id).toBe("q2");
    expect(chosenChild(question)?.isCurrent).toBe(true);
  });

  it("gives a result no branches", () => {
    const tree = expandedTree(followChoices(flowchart, ["next", "no"]));

    expect(chosenChild(chosenChild(tree))).toMatchObject({
      id: "end-no",
      isCurrent: true,
      branches: [],
    });
  });
});

describe("branches", () => {
  const walked = followChoices(flowchart, ["next", "yes", "no"]);

  it("takes another branch at an earlier step, forgetting what came after", () => {
    const other = chooseAt(walked, 1, "no");

    expect(other.path.map((step) => step.nodeId)).toEqual(["start", "q1", "end-no"]);
  });

  it("closes the branch that was taken when it is touched again", () => {
    const closed = toggleBranch(walked, 1, "yes");

    expect(closed.path).toEqual([{ nodeId: "start", choice: "next" }, { nodeId: "q1" }]);
  });

  it("takes a closed branch when it is touched", () => {
    expect(toggleBranch(walked, 2, "yes").path.at(-1)).toEqual({ nodeId: "end-a" });
    expect(toggleBranch(startWalkthrough(flowchart), 0, "next").path.at(-1)).toEqual({
      nodeId: "q1",
    });
  });
});

describe("summaryOf", () => {
  it("keeps the first sentence of a result and the whole text of any other step", () => {
    expect(summaryOf({ id: "a", kind: "end", text: "É forte. Porque sim." })).toBe("É forte.");
    expect(summaryOf({ id: "b", kind: "end", text: "Sem ponto final" })).toBe("Sem ponto final");
    expect(summaryOf({ id: "c", kind: "question", text: "Tem vogal? Veja." })).toBe(
      "Tem vogal? Veja.",
    );
  });
});
