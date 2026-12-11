import type { FlowNode, Flowchart } from "./Flowchart";

/** What a reader can answer at a step: a question has yes and no, any other step has "next". */
export type Choice = "yes" | "no" | "next";

/** One step of the path. `choice` is what the reader answered there; the current step has none yet. */
export interface PathStep {
  readonly nodeId: string;
  readonly choice?: Choice;
}

/** A walk through a flowchart, from its start to where the reader is now. */
export interface Walkthrough {
  readonly flowchart: Flowchart;
  readonly path: readonly PathStep[];
}

export function nodeOf(flowchart: Flowchart, nodeId: string): FlowNode | undefined {
  return flowchart.nodes.find((node) => node.id === nodeId);
}

export function choicesOf(node: FlowNode): readonly Choice[] {
  if (node.kind === "question") return ["yes", "no"];
  return node.kind === "end" ? [] : ["next"];
}

/** The id of the step that `choice` leads to from `node`, or undefined if that answer is not possible. */
export function targetOf(node: FlowNode, choice: Choice): string | undefined {
  return choice === "yes" ? node.yes : choice === "no" ? node.no : node.next;
}

export function startWalkthrough(flowchart: Flowchart): Walkthrough {
  return { flowchart, path: [{ nodeId: flowchart.startId }] };
}

export function currentNode(walkthrough: Walkthrough): FlowNode | undefined {
  const last = walkthrough.path.at(-1);
  return last ? nodeOf(walkthrough.flowchart, last.nodeId) : undefined;
}

export function isFinished(walkthrough: Walkthrough): boolean {
  return currentNode(walkthrough)?.kind === "end";
}

/** Answers at the current step and moves on. An answer that the step does not have changes nothing. */
export function choose(walkthrough: Walkthrough, choice: Choice): Walkthrough {
  const node = currentNode(walkthrough);
  const target = node && targetOf(node, choice);
  if (!node || !target || !choicesOf(node).includes(choice)) return walkthrough;
  const answered = walkthrough.path.map((step, index) =>
    index === walkthrough.path.length - 1 ? { ...step, choice } : step,
  );
  return { ...walkthrough, path: [...answered, { nodeId: target }] };
}

/** Goes back to the step at `index` of the path; what was after it is forgotten, so it can be answered again. */
export function goBackTo(walkthrough: Walkthrough, index: number): Walkthrough {
  if (index < 0 || index >= walkthrough.path.length - 1) return walkthrough;
  const kept = walkthrough.path.slice(0, index + 1);
  return {
    ...walkthrough,
    path: kept.map((step, position) => (position === index ? { nodeId: step.nodeId } : step)),
  };
}

export function goBack(walkthrough: Walkthrough): Walkthrough {
  return goBackTo(walkthrough, walkthrough.path.length - 2);
}

/** Walks through a flowchart with the given answers, one after the other. */
export function followChoices(flowchart: Flowchart, choices: readonly Choice[]): Walkthrough {
  return choices.reduce(choose, startWalkthrough(flowchart));
}

/** Answers at the step at `index` of the path; what came after it is forgotten, so a different answer starts a new branch. */
export function chooseAt(walkthrough: Walkthrough, index: number, choice: Choice): Walkthrough {
  return choose(goBackTo(walkthrough, index), choice);
}

/** Touching the branch that was taken closes it (back to that step); touching any other branch takes it. */
export function toggleBranch(walkthrough: Walkthrough, index: number, choice: Choice): Walkthrough {
  return walkthrough.path[index]?.choice === choice
    ? goBackTo(walkthrough, index)
    : chooseAt(walkthrough, index, choice);
}
