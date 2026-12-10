export type CalloutKind = "dica" | "atencao" | "excecao";

export type LessonBlock =
  | { readonly type: "heading"; readonly text: string }
  | { readonly type: "paragraph"; readonly text: string }
  | { readonly type: "list"; readonly items: readonly string[] }
  | { readonly type: "callout"; readonly kind: CalloutKind; readonly text: string }
  | {
      readonly type: "example";
      readonly hebrew: string;
      readonly translit: string;
      readonly meaning: string;
      /** Where the example comes from, for instance "Gênesis 1:14". */
      readonly reference?: string;
    }
  | {
      readonly type: "table";
      readonly caption: string;
      readonly headers: readonly string[];
      readonly rows: readonly (readonly string[])[];
      /** A picture for each row (a name in public/emoji), shown in a first column; a row may have none. */
      readonly icons?: readonly (string | undefined)[];
      /** A recording for each row (a path inside public/audio), played from a button in a column of its own. */
      readonly audio?: readonly (string | undefined)[];
    };

/** A short, plain-language lesson. It is part of a module and is a draft until reviewed. */
export interface Lesson {
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly LessonBlock[];
  /** Where the facts come from, written for the reader, for instance "Gesenius, §5". */
  readonly references: readonly string[];
}
