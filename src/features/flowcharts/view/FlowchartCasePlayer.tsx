"use client";

import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import { Button } from "@/shared/ui/button";
import type { Flowchart } from "../model/Flowchart";
import type { FlowchartCase } from "../model/FlowchartCase";
import { useFlowchartCaseViewModel } from "../viewmodel/useFlowchartCaseViewModel";

/** Real words that the reader picks, and then watches being decided by the flowchart, one answer at a time. */
export function FlowchartCasePlayer({
  flowchart,
  cases,
}: {
  flowchart: Flowchart;
  cases: readonly FlowchartCase[];
}) {
  const example = useFlowchartCaseViewModel(flowchart, cases);
  const { chosen } = example;

  if (!chosen) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Escolha uma palavra e veja o fluxograma decidir, passo a passo.
        </p>
        <ul className="flex flex-wrap gap-2">
          {example.cases.map((candidate) => (
            <li key={candidate.id}>
              <Button
                variant="outline"
                className="h-auto gap-3 py-2"
                onClick={() => example.select(candidate.id)}
              >
                <Hebrew inline>{candidate.hebrew}</Hebrew>
                <span className="text-xs text-muted-foreground">{candidate.label}</span>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-card p-4 text-center">
        {chosen.previousHebrew && (
          <p className="text-xs text-muted-foreground">
            A palavra de antes: <Hebrew inline>{chosen.previousHebrew}</Hebrew>
          </p>
        )}
        <Hebrew className="text-5xl">{chosen.hebrew}</Hebrew>
        <p className="text-sm text-muted-foreground">{chosen.label}</p>
      </div>
      <ol aria-label="Os passos deste exemplo" className="space-y-2">
        {example.shownSteps.map((step, index) => (
          <li
            key={index}
            className="rounded-xl border border-border p-3 text-sm motion-safe:animate-in motion-safe:fade-in"
          >
            <p>
              <MixedText>{step.question}</MixedText> <strong>{step.answer}</strong>
            </p>
            <p className="text-muted-foreground">{step.why}</p>
          </li>
        ))}
      </ol>
      {example.result && (
        <p role="status" className="rounded-2xl border-2 border-foreground bg-card p-4">
          <MixedText>{example.result.text}</MixedText>
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {!example.isComplete && <Button onClick={example.showNext}>Mostrar o próximo passo</Button>}
        {!example.isComplete && (
          <Button variant="ghost" onClick={example.showAll}>
            Mostrar tudo
          </Button>
        )}
        <Button variant="outline" onClick={example.clear}>
          Escolher outra palavra
        </Button>
      </div>
    </div>
  );
}
