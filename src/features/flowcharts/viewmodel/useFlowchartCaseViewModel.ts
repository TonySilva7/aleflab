import { useState } from "react";
import type { Flowchart } from "../model/Flowchart";
import type { FlowchartCase } from "../model/FlowchartCase";
import { currentNode, followChoices, nodeOf } from "../model/walkthrough";
import { CHOICE_LABELS } from "./useFlowchartWalkthroughViewModel";

interface CaseState {
  readonly caseId: string | null;
  /** How many steps of the chosen example are already shown. */
  readonly revealed: number;
}

const NOTHING_CHOSEN: CaseState = { caseId: null, revealed: 0 };

/** The worked examples of a flowchart: the reader picks one and watches it being decided, step by step. */
export function useFlowchartCaseViewModel(flowchart: Flowchart, cases: readonly FlowchartCase[]) {
  const [state, setState] = useState<CaseState>(NOTHING_CHOSEN);
  const chosen = cases.find((candidate) => candidate.id === state.caseId);
  const total = chosen?.steps.length ?? 0;
  const isComplete = chosen !== undefined && state.revealed >= total;

  return {
    cases,
    chosen,
    /** The steps shown so far, with the question, the answer given and why. */
    shownSteps: (chosen?.steps ?? []).slice(0, state.revealed).map((step) => ({
      question: nodeOf(flowchart, step.nodeId)?.text ?? "",
      answer: CHOICE_LABELS[step.choice],
      choice: step.choice,
      why: step.why,
    })),
    isComplete,
    /** Where the example ends, shown only when all the steps have been shown. */
    result:
      isComplete && chosen
        ? currentNode(
            followChoices(
              flowchart,
              chosen.steps.map((step) => step.choice),
            ),
          )
        : undefined,
    select: (caseId: string) => setState({ caseId, revealed: 1 }),
    showNext: () => setState({ ...state, revealed: Math.min(state.revealed + 1, total) }),
    showAll: () => setState({ ...state, revealed: total }),
    clear: () => setState(NOTHING_CHOSEN),
  };
}
