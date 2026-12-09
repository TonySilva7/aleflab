import type { Quiz } from "./Question";

/** A quiz as listed to the learner, with the module it belongs to. */
export interface QuizEntry {
  readonly quiz: Quiz;
  readonly moduleTitle: string;
  /** True when the content was not reviewed by a person yet. */
  readonly isDraft: boolean;
}
