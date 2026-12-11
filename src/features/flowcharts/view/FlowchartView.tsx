import { MixedText } from "@/shared/components/MixedText";
import type { FlowNode, Flowchart } from "../model/Flowchart";
import type { FlowchartCase } from "../model/FlowchartCase";
import { FlowchartCasePlayer } from "./FlowchartCasePlayer";
import { FlowchartWalkthrough } from "./FlowchartWalkthrough";

const KIND_LABELS = {
  start: "Começo",
  question: "Pergunta",
  action: "Faça isto",
  end: "Pronto",
} as const;

function Choice({
  label,
  target,
  flowchart,
}: {
  label: string;
  target: string;
  flowchart: Flowchart;
}) {
  const index = flowchart.nodes.findIndex((node) => node.id === target) + 1;
  return (
    <li>
      <a href={`#${flowchart.id}-${target}`} className="underline underline-offset-2">
        {label}: vá para o passo {index}
      </a>
    </li>
  );
}

function Step({
  node,
  number,
  flowchart,
}: {
  node: FlowNode;
  number: number;
  flowchart: Flowchart;
}) {
  return (
    <li
      id={`${flowchart.id}-${node.id}`}
      className="scroll-mt-20 space-y-2 rounded-xl border border-border p-4"
    >
      <p className="text-xs font-medium text-muted-foreground">
        Passo {number} · {KIND_LABELS[node.kind]}
      </p>
      <p className="text-lg">
        <MixedText>{node.text}</MixedText>
      </p>
      <ul className="space-y-1 text-sm">
        {node.yes && <Choice label="Sim" target={node.yes} flowchart={flowchart} />}
        {node.no && <Choice label="Não" target={node.no} flowchart={flowchart} />}
        {node.next && <Choice label="Depois" target={node.next} flowchart={flowchart} />}
      </ul>
    </li>
  );
}

/**
 * A decision flowchart: a mind map that the reader opens by deciding, worked examples when there are any,
 * and (for who prefers to read everything) the numbered steps with links, which work with keyboard and screen readers.
 */
export function FlowchartView({
  flowchart,
  cases = [],
}: {
  flowchart: Flowchart;
  cases?: readonly FlowchartCase[];
}) {
  return (
    <section aria-labelledby={`flowchart-${flowchart.id}`} className="space-y-4">
      <h3 id={`flowchart-${flowchart.id}`} className="text-lg font-semibold">
        {flowchart.title}
      </h3>
      <p className="text-sm text-muted-foreground">{flowchart.description}</p>
      <FlowchartWalkthrough flowchart={flowchart} />
      {cases.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold">Veja com palavras de verdade</h4>
          <FlowchartCasePlayer flowchart={flowchart} cases={cases} />
        </div>
      )}
      <details className="rounded-xl border border-border p-3">
        <summary className="cursor-pointer text-sm font-medium">
          Ver todos os passos de uma vez
        </summary>
        <ol className="mt-3 space-y-3">
          {flowchart.nodes.map((node, index) => (
            <Step key={node.id} node={node} number={index + 1} flowchart={flowchart} />
          ))}
        </ol>
      </details>
    </section>
  );
}
