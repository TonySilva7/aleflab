import type { TreeNodeView } from "./treeView";
import type { Choice } from "./walkthrough";

/** Where the pill of a branch sits, in words: the view turns it into pixels. */
export type BranchPlacement =
  /** The branch that was taken: on the line down to the next step. */
  | "taken"
  /** A branch that was not taken, beside the step that the taken one leads to. */
  | "beside"
  /** The only way out of the step the reader is at. */
  | "below-only"
  /** The first and the second way out of the step the reader is at, side by side below it. */
  | "below-first"
  | "below-second";

/** A step of the mind map. `depth` is its line: the map grows downward, one line for each step walked. */
export interface MapStepItem {
  readonly type: "step";
  readonly id: string;
  readonly depth: number;
  readonly isCurrent: boolean;
}

/** A branch of the mind map: a pill that is open when it was taken and closed otherwise. */
export interface MapBranchItem {
  readonly type: "branch";
  readonly parentId: string;
  readonly parentDepth: number;
  readonly choice: Choice;
  readonly isOpen: boolean;
  readonly placement: BranchPlacement;
}

export type MapItem = MapStepItem | MapBranchItem;

export interface MapLayout {
  /** In reading order: a step, then its branches, each followed by what it opened. */
  readonly items: readonly MapItem[];
  /** The line of the last step: the map is that many lines tall, plus the way out below it. */
  readonly lastDepth: number;
  /** True when the last step has ways out that are still closed, which need room below it. */
  readonly hasWaysOutBelow: boolean;
}

interface BranchPosition {
  readonly index: number;
  readonly count: number;
  /** True when one of the branches of the step was taken. */
  readonly hasTaken: boolean;
  readonly isTaken: boolean;
}

function placementOf({ index, count, hasTaken, isTaken }: BranchPosition): BranchPlacement {
  if (isTaken) return "taken";
  if (hasTaken) return "beside";
  if (count === 1) return "below-only";
  return index === 0 ? "below-first" : "below-second";
}

function collect(node: TreeNodeView, items: MapItem[]): void {
  items.push({ type: "step", id: node.id, depth: node.pathIndex, isCurrent: node.isCurrent });
  const hasTaken = node.branches.some((branch) => branch.isChosen);
  node.branches.forEach((branch, index) => {
    items.push({
      type: "branch",
      parentId: node.id,
      parentDepth: node.pathIndex,
      choice: branch.choice,
      isOpen: branch.isChosen,
      placement: placementOf({
        index,
        count: node.branches.length,
        hasTaken,
        isTaken: branch.isChosen,
      }),
    });
    if (branch.child) collect(branch.child, items);
  });
}

/**
 * Lays the open part of the tree out as a mind map that grows downward: the steps walked are a column,
 * a branch that was not taken is a closed pill beside it, and the ways out of the current step are
 * closed pills right below it. Only what the reader has opened is placed, so the map is always narrow.
 */
export function layoutOpenTree(tree: TreeNodeView): MapLayout {
  const items: MapItem[] = [];
  collect(tree, items);
  const steps = items.filter((item): item is MapStepItem => item.type === "step");
  const last = steps.at(-1);
  return {
    items,
    lastDepth: last?.depth ?? 0,
    hasWaysOutBelow: items.some(
      (item) => item.type === "branch" && item.placement.startsWith("below"),
    ),
  };
}
