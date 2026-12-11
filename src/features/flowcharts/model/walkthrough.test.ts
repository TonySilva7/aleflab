import { describe, expect, it } from "vitest";
import type { Flowchart } from "./Flowchart";
import {
  choicesOf,
  choose,
  currentNode,
  followChoices,
  goBack,
  goBackTo,
  isFinished,
  startWalkthrough,
} from "./walkthrough";

const flowchart: Flowchart = {
  id: "f",
  title: "T",
  description: "D",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Comece", next: "q1" },
    { id: "q1", kind: "question", text: "Primeira?", yes: "q2", no: "no-end" },
    { id: "q2", kind: "question", text: "Segunda?", yes: "yes-end", no: "no-end" },
    { id: "yes-end", kind: "end", text: "Sim, sim" },
    { id: "no-end", kind: "end", text: "Não" },
  ],
};

describe("walkthrough", () => {
  it("starts at the start of the flowchart, with nothing answered", () => {
    const walk = startWalkthrough(flowchart);

    expect(currentNode(walk)?.id).toBe("start");
    expect(walk.path).toEqual([{ nodeId: "start" }]);
    expect(isFinished(walk)).toBe(false);
  });

  it("offers yes and no on a question, 'next' on any other step and nothing at the end", () => {
    const [start, question, end] = [flowchart.nodes[0], flowchart.nodes[1], flowchart.nodes[3]];

    expect([choicesOf(start), choicesOf(question), choicesOf(end)]).toEqual([
      ["next"],
      ["yes", "no"],
      [],
    ]);
  });

  it("follows the answers and remembers what was answered at each step", () => {
    const walk = followChoices(flowchart, ["next", "yes", "no"]);

    expect(walk.path).toEqual([
      { nodeId: "start", choice: "next" },
      { nodeId: "q1", choice: "yes" },
      { nodeId: "q2", choice: "no" },
      { nodeId: "no-end" },
    ]);
    expect(isFinished(walk)).toBe(true);
  });

  it("ignores an answer that the step does not have, and any answer at the end", () => {
    const atStart = startWalkthrough(flowchart);
    const finished = followChoices(flowchart, ["next", "no"]);

    expect(choose(atStart, "yes")).toBe(atStart);
    expect(choose(finished, "next")).toBe(finished);
  });

  it("goes back one step, forgetting the answer given there so it can be answered again", () => {
    const walk = followChoices(flowchart, ["next", "yes"]);

    const back = goBack(walk);

    expect(back.path).toEqual([{ nodeId: "start", choice: "next" }, { nodeId: "q1" }]);
    expect(choose(back, "no").path.at(-1)).toEqual({ nodeId: "no-end" });
  });

  it("goes back to any step of the path", () => {
    const walk = followChoices(flowchart, ["next", "yes", "yes"]);

    expect(goBackTo(walk, 0).path).toEqual([{ nodeId: "start" }]);
  });

  it("cannot go back from the start, nor to a step that is not behind", () => {
    const start = startWalkthrough(flowchart);
    const walk = followChoices(flowchart, ["next"]);

    expect(goBack(start)).toBe(start);
    expect(goBackTo(walk, 1)).toBe(walk);
    expect(goBackTo(walk, -1)).toBe(walk);
  });
});
