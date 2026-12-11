import { useState } from "react";
import { useActivityRecorder } from "@/features/progress/viewmodel/useActivityRecorder";
import type { Flowchart } from "../model/Flowchart";
import { layoutOpenTree } from "../model/mapLayout";
import { expandedTree } from "../model/treeView";
import {
  currentNode,
  goBack,
  isFinished,
  startWalkthrough,
  toggleBranch,
  type Choice,
  type Walkthrough,
} from "../model/walkthrough";

export const CHOICE_LABELS: Readonly<Record<Choice, string>> = {
  yes: "Sim",
  no: "Não",
  next: "Continuar",
};

function mapOf(walkthrough: Walkthrough) {
  const tree = expandedTree(walkthrough);
  return tree && layoutOpenTree(tree);
}

/** The flowchart as a mind map that the reader opens by deciding, with a way back. */
export function useFlowchartWalkthroughViewModel(flowchart: Flowchart) {
  const recorder = useActivityRecorder();
  const [walkthrough, setWalkthrough] = useState(() => startWalkthrough(flowchart));
  const node = currentNode(walkthrough);
  const finished = isFinished(walkthrough);

  const moveTo = (next: Walkthrough) => {
    setWalkthrough(next);
    // Reaching an answer is studying: it counts for the days in a row.
    if (!finished && isFinished(next)) recorder.recordStudy();
  };

  return {
    node,
    /** The mind map, which is born closed and grows as the reader decides. */
    map: mapOf(walkthrough),
    /** The number of the step the reader is at, starting at 1. */
    stepNumber: walkthrough.path.length,
    isFinished: finished,
    canGoBack: walkthrough.path.length > 1,
    /** Takes a branch of the tree, or closes it when it is the one that was taken. */
    toggleBranch: (index: number, choice: Choice) =>
      moveTo(toggleBranch(walkthrough, index, choice)),
    goBack: () => setWalkthrough(goBack(walkthrough)),
    restart: () => setWalkthrough(startWalkthrough(flowchart)),
  };
}
