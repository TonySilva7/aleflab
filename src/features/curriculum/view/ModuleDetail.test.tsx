import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { aModule, aSource } from "../model/testing/builders";
import { ModuleDetail } from "./ModuleDetail";

const decks = [{ id: "deck-a", title: "Baralho A", description: "Sobre A" }];
const quizzes = [{ id: "quiz-a", title: "Quiz A", description: "Sobre o quiz" }];

function renderDetail(
  module = aModule({ deckIds: ["deck-a"], quizIds: ["quiz-a"] }),
  sources = [aSource()],
  extras: Partial<Parameters<typeof ModuleDetail>[0]> = {},
) {
  return render(
    <ModuleDetail
      module={module}
      levelTitle="Alfabetização"
      lessons={[]}
      flowcharts={[]}
      passages={[]}
      {...extras}
      decks={decks}
      quizzes={quizzes}
      sources={sources}
    />,
  );
}

describe("ModuleDetail", () => {
  it("shows the module, its level and a way back to the trail", () => {
    renderDetail();

    expect(screen.getByRole("heading", { name: "Module" })).toBeInTheDocument();
    expect(screen.getByText("Alfabetização")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Voltar à trilha/ })).toHaveAttribute("href", "/");
  });

  it("links the decks and the quizzes of the module", () => {
    renderDetail();

    expect(screen.getByRole("link", { name: /Baralho A/ })).toHaveAttribute(
      "href",
      "/flashcards/deck-a",
    );
    expect(screen.getByRole("link", { name: /Quiz A/ })).toHaveAttribute("href", "/quiz/quiz-a");
  });

  it("warns about draft content", () => {
    renderDetail(aModule({ deckIds: ["deck-a"], status: "rascunho" }));

    expect(screen.getByLabelText("Aviso de rascunho")).toHaveTextContent("ainda não foi revisado");
  });

  it("does not warn about reviewed content", () => {
    renderDetail(aModule({ deckIds: ["deck-a"], status: "revisado" }));

    expect(screen.queryByLabelText("Aviso de rascunho")).not.toBeInTheDocument();
  });

  it("says a module without content is still being prepared", () => {
    renderDetail(aModule());

    expect(screen.getByRole("status")).toHaveTextContent("ainda está sendo preparado");
    expect(screen.queryByRole("link", { name: /Baralho A/ })).not.toBeInTheDocument();
  });

  it("lists the sources with their license", () => {
    renderDetail(undefined, [
      aSource({ citation: "Uma fonte", license: "CC BY 4.0", url: "https://example.org" }),
    ]);

    expect(screen.getByRole("link", { name: "Uma fonte" })).toHaveAttribute(
      "href",
      "https://example.org",
    );
    expect(screen.getByText(/CC BY 4.0/)).toBeInTheDocument();
  });

  it("omits the sources section when the module cites none", () => {
    renderDetail(undefined, []);

    expect(screen.queryByRole("heading", { name: "Fontes" })).not.toBeInTheDocument();
  });

  it("shows the lessons and the flowcharts of the module", () => {
    const lessons = [
      {
        id: "l1",
        title: "Uma lição",
        references: ["Fonte"],
        blocks: [{ type: "paragraph" as const, text: "Texto." }],
      },
    ];
    const flowcharts = [
      {
        id: "f1",
        title: "Um fluxograma",
        description: "Descrição",
        startId: "s",
        nodes: [{ id: "s", kind: "end" as const, text: "Fim" }],
      },
    ];

    renderDetail(aModule({ lessonIds: ["l1"], flowchartIds: ["f1"] }), [], { lessons, flowcharts });

    expect(screen.getByRole("heading", { name: "Uma lição" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Fluxogramas" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Um fluxograma" })).toBeInTheDocument();
  });
});
