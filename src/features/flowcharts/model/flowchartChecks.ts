import type { FlowNode, Flowchart } from "./Flowchart";
import { targetOf, type Choice } from "./walkthrough";

export function targetsOf(node: FlowNode): readonly string[] {
  return [node.next, node.yes, node.no].filter((target): target is string => target !== undefined);
}

function problemsOfNode(node: FlowNode, knownIds: ReadonlySet<string>): readonly string[] {
  const problems = targetsOf(node)
    .filter((target) => !knownIds.has(target))
    .map((target) => `"${node.id}" points to missing "${target}"`);
  if (node.kind === "question" && (!node.yes || !node.no))
    problems.push(`question "${node.id}" needs yes and no`);
  if (node.kind !== "question" && node.kind !== "end" && !node.next)
    problems.push(`"${node.id}" has nowhere to go`);
  return problems;
}

function reachableIds(flowchart: Flowchart): ReadonlySet<string> {
  const byId = new Map(flowchart.nodes.map((node) => [node.id, node]));
  const reached = new Set<string>();
  const pending = [flowchart.startId];
  for (let id = pending.pop(); id !== undefined; id = pending.pop()) {
    const node = byId.get(id);
    if (node && !reached.has(id)) {
      reached.add(id);
      pending.push(...targetsOf(node));
    }
  }
  return reached;
}

/** Problems that would leave a reader stuck: dangling arrows, unreachable steps, questions without both answers. */
export function findFlowchartProblems(flowchart: Flowchart): readonly string[] {
  const knownIds = new Set(flowchart.nodes.map((node) => node.id));
  const reached = reachableIds(flowchart);
  return [
    ...(knownIds.has(flowchart.startId) ? [] : [`start "${flowchart.startId}" does not exist`]),
    ...flowchart.nodes.flatMap((node) => problemsOfNode(node, knownIds)),
    ...flowchart.nodes
      .filter((node) => !reached.has(node.id))
      .map((node) => `"${node.id}" cannot be reached`),
  ];
}

/** Problems of a worked example: a step that is not where the path is, an answer that does not exist, or a path that does not end. */
export function findCaseProblems(
  flowchart: Flowchart,
  steps: readonly { nodeId: string; choice: Choice }[],
): readonly string[] {
  const problems: string[] = [];
  let nodeId: string | undefined = flowchart.startId;
  for (const step of steps) {
    const node: FlowNode | undefined = flowchart.nodes.find((candidate) => candidate.id === nodeId);
    if (!node || step.nodeId !== nodeId)
      problems.push(`expected "${nodeId}" but the example is at "${step.nodeId}"`);
    nodeId = node && targetOf(node, step.choice);
    if (nodeId === undefined) problems.push(`"${step.nodeId}" has no answer "${step.choice}"`);
    if (nodeId === undefined) break;
  }
  const last = flowchart.nodes.find((candidate) => candidate.id === nodeId);
  if (nodeId !== undefined && last?.kind !== "end")
    problems.push(`the example stops at "${nodeId}", which is not an end`);
  return problems;
}
