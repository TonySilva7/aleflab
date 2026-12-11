import type { Flowchart } from "@/features/flowcharts/model/Flowchart";
import type { FlowchartCase } from "@/features/flowcharts/model/FlowchartCase";
import { DAGESH_CASES } from "./dageshCases";
import { PREPOSITION_CASES } from "./prepositionCases";
import { PREPOSITION_FLOWCHARTS } from "./prepositionFlowcharts";
import { SYLLABLE_FLOWCHARTS } from "./syllableFlowcharts";

/** Every decision flowchart; a new one is a new file added to this list. */
export const FLOWCHARTS: readonly Flowchart[] = [...SYLLABLE_FLOWCHARTS, ...PREPOSITION_FLOWCHARTS];

export function findFlowchart(flowchartId: string): Flowchart | undefined {
  return FLOWCHARTS.find((flowchart) => flowchart.id === flowchartId);
}

/** Worked examples, by the id of the flowchart they go through. */
const CASES_BY_FLOWCHART: Readonly<Record<string, readonly FlowchartCase[]>> = {
  "dagesh-kind": DAGESH_CASES,
  "inseparable-prepositions": PREPOSITION_CASES,
};

export function findFlowchartCases(flowchartId: string): readonly FlowchartCase[] {
  return CASES_BY_FLOWCHART[flowchartId] ?? [];
}
