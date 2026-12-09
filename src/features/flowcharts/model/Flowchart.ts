export type FlowNodeKind = "start" | "question" | "action" | "end";

/** One step. A question has `yes` and `no`; every other step has at most one `next`. */
export interface FlowNode {
  readonly id: string;
  readonly kind: FlowNodeKind;
  readonly text: string;
  readonly next?: string;
  readonly yes?: string;
  readonly no?: string;
}

export interface Flowchart {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly startId: string;
  readonly nodes: readonly FlowNode[];
}
