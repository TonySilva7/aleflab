export interface GlossaryTerm {
  readonly id: string;
  readonly term: string;
  /** Plain-language explanation, written so that a child can understand it. */
  readonly definition: string;
  /** The module that teaches the term; the glossary links to it. */
  readonly moduleId: string;
}
