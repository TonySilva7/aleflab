export type Answer =
  | { readonly type: "mcq"; readonly choice: number }
  | { readonly type: "tf"; readonly value: boolean }
  /** `cuts` are the positions after which the learner marked a syllable break, in letters. */
  | { readonly type: "split"; readonly cuts: readonly number[] }
  | { readonly type: "count-vowels"; readonly count: number };
