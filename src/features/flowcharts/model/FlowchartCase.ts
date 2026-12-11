import type { Choice } from "./walkthrough";

/** One answer of a worked example: at which step, what was answered and why, in plain words. */
export interface CaseStep {
  readonly nodeId: string;
  readonly choice: Choice;
  readonly why: string;
}

/** A real example that goes through a flowchart by itself, step by step, so the reader sees how to decide. */
export interface FlowchartCase {
  readonly id: string;
  /** What the reader picks: for instance the transliteration and where it is from. */
  readonly label: string;
  /** The Hebrew that the example is about; the word before it, when it matters, comes first. */
  readonly hebrew: string;
  readonly previousHebrew?: string;
  readonly steps: readonly CaseStep[];
}
