import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import type { Flowchart } from "../model/Flowchart";
import { FlowchartView } from "./FlowchartView";

const flowchart: Flowchart = {
  id: "f1",
  title: "Como decidir",
  description: "Siga os passos.",
  startId: "start",
  nodes: [
    { id: "start", kind: "start", text: "Comece aqui", next: "q" },
    { id: "q", kind: "question", text: "Tem vogal?", yes: "ok", no: "ok" },
    { id: "ok", kind: "end", text: "Fim" },
  ],
};

it("lists every step in order with its kind and number", () => {
  render(<FlowchartView flowchart={flowchart} />);

  expect(screen.getByText("Passo 1 · Começo")).toBeInTheDocument();
  expect(screen.getByText("Passo 2 · Pergunta")).toBeInTheDocument();
  expect(screen.getByText("Passo 3 · Pronto")).toBeInTheDocument();
});

it("links each answer to the step it leads to, so it works with the keyboard", () => {
  render(<FlowchartView flowchart={flowchart} />);

  expect(screen.getByRole("link", { name: "Depois: vá para o passo 2" })).toHaveAttribute(
    "href",
    "#f1-q",
  );
  expect(screen.getAllByRole("link", { name: /vá para o passo 3/ })).toHaveLength(2);
  expect(document.getElementById("f1-ok")).not.toBeNull();
});

it("names the flowchart and its purpose", () => {
  render(<FlowchartView flowchart={flowchart} />);

  expect(screen.getByRole("heading", { name: "Como decidir" })).toBeInTheDocument();
  expect(screen.getByText("Siga os passos.")).toBeInTheDocument();
});
