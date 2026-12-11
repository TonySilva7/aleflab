import type { FlowNode } from "./Flowchart";
import { choicesOf, nodeOf, type Choice, type Walkthrough } from "./walkthrough";

/** One way out of a step. Only the branch that was taken is open and shows the step it leads to. */
export interface TreeBranchView {
  readonly choice: Choice;
  readonly isChosen: boolean;
  readonly child?: TreeNodeView;
}

/** A step of the tree that the reader has opened by deciding. */
export interface TreeNodeView {
  readonly id: string;
  /** Where the step is in the path walked so far. */
  readonly pathIndex: number;
  readonly isCurrent: boolean;
  readonly branches: readonly TreeBranchView[];
}

function viewAt(walkthrough: Walkthrough, index: number): TreeNodeView | undefined {
  const step = walkthrough.path[index];
  const node = step && nodeOf(walkthrough.flowchart, step.nodeId);
  if (!step || !node) return undefined;
  return {
    id: node.id,
    pathIndex: index,
    isCurrent: index === walkthrough.path.length - 1,
    branches: choicesOf(node).map((choice) => {
      const isChosen = step.choice === choice;
      return { choice, isChosen, child: isChosen ? viewAt(walkthrough, index + 1) : undefined };
    }),
  };
}

/**
 * The tree as the reader has opened it: the start, and below it only the branches that were taken.
 * Every other branch stays closed, so the tree grows as the reader decides.
 */
export function expandedTree(walkthrough: Walkthrough): TreeNodeView | undefined {
  return viewAt(walkthrough, 0);
}

/** The text that fits in a box of the tree: a result keeps only its first sentence, the rest is on the step itself. */
export function summaryOf(node: FlowNode): string {
  if (node.kind !== "end") return node.text;
  const firstSentenceEnd = node.text.indexOf(". ");
  return firstSentenceEnd === -1 ? node.text : node.text.slice(0, firstSentenceEnd + 1);
}
