import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Flowchart } from "../model/Flowchart";
import type { FlowchartCase } from "../model/FlowchartCase";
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

const allSteps = () =>
  within(screen.getByText("Ver todos os passos de uma vez").closest("details")!);

it("lists every step in order with its kind and number, for who prefers to read everything", () => {
  render(<FlowchartView flowchart={flowchart} />);

  expect(allSteps().getByText("Passo 1 · Começo")).toBeInTheDocument();
  expect(allSteps().getByText("Passo 2 · Pergunta")).toBeInTheDocument();
  expect(allSteps().getByText("Passo 3 · Pronto")).toBeInTheDocument();
});

it("links each answer to the step it leads to, so it works with the keyboard", () => {
  render(<FlowchartView flowchart={flowchart} />);

  expect(allSteps().getByRole("link", { name: "Depois: vá para o passo 2" })).toHaveAttribute(
    "href",
    "#f1-q",
  );
  expect(allSteps().getAllByRole("link", { name: /vá para o passo 3/ })).toHaveLength(2);
  expect(document.getElementById("f1-ok")).not.toBeNull();
});

it("names the flowchart and its purpose", () => {
  render(<FlowchartView flowchart={flowchart} />);

  expect(screen.getByRole("heading", { name: "Como decidir" })).toBeInTheDocument();
  expect(screen.getByText("Siga os passos.")).toBeInTheDocument();
});

const map = () => within(screen.getByRole("region", { name: "Mapa do fluxograma" }));
const currentStep = () => document.querySelector("[aria-live]") as HTMLElement;

it("is born closed: only the first step, and its way out is a closed branch", () => {
  render(<FlowchartView flowchart={flowchart} />);

  expect(map().getByText("Comece aqui")).toBeInTheDocument();
  expect(map().queryByText("Tem vogal?")).not.toBeInTheDocument();
  expect(map().getByRole("button", { name: "Continuar", expanded: false })).toBeInTheDocument();
  expect(currentStep()).toHaveTextContent("Comece aqui");
});

it("opens the map as the reader decides, and says in words where the reader is", async () => {
  const user = userEvent.setup();
  render(<FlowchartView flowchart={flowchart} />);

  await user.click(map().getByRole("button", { name: "Continuar" }));

  expect(map().getByRole("button", { name: "Continuar", expanded: true })).toBeInTheDocument();
  expect(map().getByText("Tem vogal?").closest("[aria-current]")).toHaveAttribute(
    "aria-current",
    "step",
  );
  expect(map().getByText("já passou:")).toBeInTheDocument();
  expect(map().getByRole("button", { name: "Sim", expanded: false })).toBeInTheDocument();
  expect(map().getByRole("button", { name: "Não", expanded: false })).toBeInTheDocument();
  expect(currentStep()).toHaveTextContent("Tem vogal?");
});

it("shows the text of the step only for a screen reader while the reader decides, and in full at the result", async () => {
  const user = userEvent.setup();
  render(<FlowchartView flowchart={flowchart} />);
  await user.click(map().getByRole("button", { name: "Continuar" }));

  expect(currentStep().querySelector("p")).toHaveClass("sr-only");
  expect(currentStep()).toHaveTextContent("Você está no passo 2 · Pergunta: Tem vogal?");

  await user.click(map().getByRole("button", { name: "Sim" }));

  expect(map().getByText("Fim")).toBeInTheDocument();
  expect(currentStep().querySelector(".sr-only")).toBeNull();
  expect(within(currentStep()).getByText("Resultado")).toBeVisible();
  expect(within(currentStep()).getByText("Fim")).toBeVisible();
});

it("closes a branch that was taken when it is touched again", async () => {
  const user = userEvent.setup();
  render(<FlowchartView flowchart={flowchart} />);
  await user.click(map().getByRole("button", { name: "Continuar" }));
  await user.click(map().getByRole("button", { name: "Sim" }));

  await user.click(map().getByRole("button", { name: "Sim" }));

  expect(map().queryByText("Fim")).not.toBeInTheDocument();
  expect(currentStep()).toHaveTextContent("Tem vogal?");
});

it("goes back one step and starts over", async () => {
  const user = userEvent.setup();
  render(<FlowchartView flowchart={flowchart} />);
  expect(screen.queryByRole("button", { name: "Voltar um passo" })).not.toBeInTheDocument();
  await user.click(map().getByRole("button", { name: "Continuar" }));
  await user.click(map().getByRole("button", { name: "Sim" }));

  await user.click(screen.getByRole("button", { name: "Voltar um passo" }));
  expect(currentStep()).toHaveTextContent("Tem vogal?");

  await user.click(screen.getByRole("button", { name: "Recomeçar" }));
  expect(currentStep()).toHaveTextContent("Comece aqui");
  expect(map().queryByText("Tem vogal?")).not.toBeInTheDocument();
});

describe("worked example", () => {
  const cases: readonly FlowchartCase[] = [
    {
      id: "c1",
      label: "palavra (Gênesis 1:1)",
      hebrew: "בּ",
      steps: [
        { nodeId: "start", choice: "next", why: "Começa aqui." },
        { nodeId: "q", choice: "yes", why: "Há uma vogal." },
      ],
    },
  ];

  it("offers no example when the flowchart has none", () => {
    render(<FlowchartView flowchart={flowchart} />);

    expect(screen.queryByText("Veja com palavras de verdade")).not.toBeInTheDocument();
  });

  it("lets the reader pick a word and shows the decision one step at a time, with the reason", async () => {
    const user = userEvent.setup();
    render(<FlowchartView flowchart={flowchart} cases={cases} />);

    await user.click(screen.getByRole("button", { name: /palavra \(Gênesis 1:1\)/ }));
    expect(screen.getByText("Começa aqui.")).toBeInTheDocument();
    expect(screen.queryByText("Há uma vogal.")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Mostrar o próximo passo" }));
    expect(screen.getByText("Há uma vogal.")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Fim");
  });

  it("goes back to the list of words", async () => {
    const user = userEvent.setup();
    render(<FlowchartView flowchart={flowchart} cases={cases} />);
    await user.click(screen.getByRole("button", { name: /palavra/ }));

    await user.click(screen.getByRole("button", { name: "Escolher outra palavra" }));

    expect(screen.getByRole("button", { name: /palavra/ })).toBeInTheDocument();
  });
});

describe("tree map of a flowchart that goes back to a step", () => {
  const looping: Flowchart = {
    id: "loop",
    title: "Repita",
    description: "Volta até acertar.",
    startId: "ask",
    nodes: [
      { id: "ask", kind: "question", text: "Acabou?", yes: "done", no: "ask" },
      { id: "done", kind: "end", text: "Pronto" },
    ],
  };

  it("shows the same step again each time the reader comes back to it, without repeated keys", async () => {
    const user = userEvent.setup();
    const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(<FlowchartView flowchart={looping} />);

    await user.click(map().getByRole("button", { name: "Não" }));
    await user.click(map().getAllByRole("button", { name: "Não", expanded: false }).at(-1)!);

    expect(map().getAllByText("Acabou?")).toHaveLength(3);
    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
  });
});
