import type { Flowchart } from "@/features/flowcharts/model/Flowchart";
import { SYLLABLE_FLOWCHARTS } from "./syllableFlowcharts";

/** Every decision flowchart; a new one is a new file added to this list. */
export const FLOWCHARTS: readonly Flowchart[] = [...SYLLABLE_FLOWCHARTS];

export function findFlowchart(flowchartId: string): Flowchart | undefined {
  return FLOWCHARTS.find((flowchart) => flowchart.id === flowchartId);
}
