import type { FlowchartCase, CaseStep } from "@/features/flowcharts/model/FlowchartCase";
import { dageshVerdicts, type DageshReason } from "@/features/hebrew/model/dagesh";
import { DAGESH_EXAMPLES, type DageshExample } from "../level1/dageshExamples";

// No Hebrew is typed here: every word comes from DAGESH_EXAMPLES (Genesis, OSHB S-001, and Gesenius §13),
// and the path through the flowchart is worked out from the same code that classifies it
// (features/hebrew/model/dagesh.ts), so the example cannot disagree with the rule.

/** How many words are offered for each way the flowchart can end. */
const CASES_PER_REASON = 2;

interface Context {
  readonly letterName: string;
  readonly previousTranslit?: string;
}

const start = ({ letterName }: Context): CaseStep => ({
  nodeId: "start",
  choice: "next",
  why: `Primeiro, ache o ponto dentro da letra. Aqui ele está no ${letterName}.`,
});

const bgdkpt = (answer: "yes" | "no", { letterName }: Context): CaseStep => ({
  nodeId: "is-bgdkpt",
  choice: answer,
  why:
    answer === "yes"
      ? `O ${letterName} é uma das seis letras.`
      : `O ${letterName} não é uma das seis. Nas outras letras, o ponto só pode ser forte.`,
});

const vowelBefore = (answer: "yes" | "no", { letterName }: Context): CaseStep => ({
  nodeId: "vowel-before",
  choice: answer,
  why:
    answer === "yes"
      ? `Logo antes do ${letterName} há uma vogal.`
      : `Antes do ${letterName} não há vogal, só um shevá parado.`,
});

const firstLetter = (answer: "yes" | "no", { letterName }: Context): CaseStep => ({
  nodeId: "first-letter",
  choice: answer,
  why:
    answer === "yes"
      ? `O ${letterName} é a primeira letra da palavra.`
      : `O ${letterName} não é a primeira letra: há uma letra antes dele.`,
});

const wordBefore = ({ previousTranslit }: Context, startsText: boolean): CaseStep => ({
  nodeId: "word-before",
  choice: "yes",
  why: startsText
    ? "Esta palavra abre o texto, então não há palavra antes."
    : `A palavra de antes (${previousTranslit}) termina numa consoante sem vogal.`,
});

const PATHS: Readonly<Record<DageshReason, (context: Context) => readonly CaseStep[]>> = {
  "not-bgdkpt": (context) => [start(context), bgdkpt("no", context)],
  "after-vowel": (context) => [start(context), bgdkpt("yes", context), vowelBefore("yes", context)],
  "after-silent-sheva": (context) => [
    start(context),
    bgdkpt("yes", context),
    vowelBefore("no", context),
    firstLetter("no", context),
  ],
  "word-start-after-consonant": (context) => [
    start(context),
    bgdkpt("yes", context),
    vowelBefore("no", context),
    firstLetter("yes", context),
    wordBefore(context, false),
  ],
  "text-start": (context) => [
    start(context),
    bgdkpt("yes", context),
    vowelBefore("no", context),
    firstLetter("yes", context),
    wordBefore(context, true),
  ],
};

interface Classified {
  readonly example: DageshExample;
  readonly reason: DageshReason;
}

function classify(example: DageshExample): Classified | undefined {
  const [verdict] = dageshVerdicts(example.word.text, { previousWord: example.previous?.text });
  return verdict ? { example, reason: verdict.reason } : undefined;
}

function toCase({ example, reason }: Classified): FlowchartCase {
  const context = { letterName: example.letterName, previousTranslit: example.previous?.translit };
  return {
    id: example.id,
    label: `${example.word.translit} (${example.reference})`,
    hebrew: example.word.text,
    previousHebrew: example.previous?.text,
    steps: PATHS[reason](context),
  };
}

function firstOfEachReason(classified: readonly Classified[]): readonly Classified[] {
  const counts = new Map<DageshReason, number>();
  return classified.filter(({ reason }) => {
    const count = counts.get(reason) ?? 0;
    counts.set(reason, count + 1);
    return count < CASES_PER_REASON;
  });
}

/** Real words that go through the "Que dagesh é este?" flowchart by themselves, at least one for every ending. */
export const DAGESH_CASES: readonly FlowchartCase[] = firstOfEachReason(
  DAGESH_EXAMPLES.flatMap((example) => classify(example) ?? []),
).map(toCase);
