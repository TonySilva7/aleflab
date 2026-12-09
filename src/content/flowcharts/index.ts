import type { Flowchart } from "@/features/flowcharts/model/Flowchart";

/** Every decision flowchart; a new one is a new file added to this list. */
export const FLOWCHARTS: readonly Flowchart[] = [];

export function findFlowchart(flowchartId: string): Flowchart | undefined {
  return FLOWCHARTS.find((flowchart) => flowchart.id === flowchartId);
}
