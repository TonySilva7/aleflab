"use client";

import { MixedText } from "@/shared/components/MixedText";
import { Button } from "@/shared/ui/button";
import { useFlowchartWalkthroughViewModel } from "../viewmodel/useFlowchartWalkthroughViewModel";
import type { Flowchart } from "../model/Flowchart";
import { FlowchartMap } from "./FlowchartMap";

const KIND_LABELS = {
  start: "Começo",
  question: "Pergunta",
  action: "Faça isto",
  end: "Resultado",
} as const;

/**
 * The flowchart as a mind map that the reader opens by deciding. When it ends, the full text of the
 * result is shown under the map (its box keeps only the first sentence), and there is a way back.
 */
export function FlowchartWalkthrough({ flowchart }: { flowchart: Flowchart }) {
  const walk = useFlowchartWalkthroughViewModel(flowchart);
  const { node } = walk;
  if (!node || !walk.map) return null;

  return (
    // One box for the map, the step the reader is at and the buttons: they work together.
    <div className="space-y-4 rounded-2xl border border-border bg-card/50 p-2.5 sm:p-4">
      <p className="text-sm text-muted-foreground">
        O mapa nasce com os ramos fechados e se abre conforme você decide. Toque num ramo fechado
        para seguir por ele, ou num aberto para fechá-lo.
      </p>
      <FlowchartMap flowchart={flowchart} map={walk.map} onToggle={walk.toggleBranch} />
      {/* Always present, so a screen reader hears each step as the reader moves. Only the result is shown:
          before it, the text of the step is already in the box of the map. */}
      <div aria-live="polite">
        {walk.isFinished ? (
          <div className="space-y-1 rounded-xl border-2 border-foreground bg-background p-4">
            <p className="text-xs font-medium text-muted-foreground">{KIND_LABELS.end}</p>
            <p className="text-lg leading-snug">
              <MixedText>{node.text}</MixedText>
            </p>
          </div>
        ) : (
          <p className="sr-only">
            Você está no passo {walk.stepNumber} · {KIND_LABELS[node.kind]}:{" "}
            <MixedText>{node.text}</MixedText>
          </p>
        )}
      </div>
      {walk.canGoBack && (
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={walk.goBack}>
            Voltar um passo
          </Button>
          <Button variant="ghost" onClick={walk.restart}>
            Recomeçar
          </Button>
        </div>
      )}
    </div>
  );
}
