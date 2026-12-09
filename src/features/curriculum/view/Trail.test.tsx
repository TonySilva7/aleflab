import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { aCurriculum, aLevel, aModule } from "../model/testing/builders";
import { Trail } from "./Trail";

const curriculum = aCurriculum({
  levels: [
    aLevel({ id: "nivel-1", order: 1, title: "Alfabetização", goal: "Aprender as letras." }),
    aLevel({ id: "nivel-2", order: 2, title: "Palavras", goal: "Formar palavras." }),
  ],
  modules: [
    aModule({
      id: "pronto",
      levelId: "nivel-1",
      title: "Módulo pronto",
      deckIds: ["d"],
      status: "rascunho",
    }),
    aModule({
      id: "revisado",
      levelId: "nivel-1",
      title: "Módulo revisado",
      quizIds: ["q"],
      status: "revisado",
    }),
    aModule({ id: "futuro", levelId: "nivel-2", title: "Módulo futuro" }),
  ],
});

describe("Trail", () => {
  it("shows each level with its number, title and goal", () => {
    render(<Trail curriculum={curriculum} />);

    expect(screen.getByRole("heading", { name: "Nível 1 · Alfabetização" })).toBeInTheDocument();
    expect(screen.getByText("Aprender as letras.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Nível 2 · Palavras" })).toBeInTheDocument();
  });

  it("groups the modules under their level", () => {
    render(<Trail curriculum={curriculum} />);

    const levelOne = screen.getByRole("region", { name: "Nível 1 · Alfabetização" });
    expect(within(levelOne).getByText("Módulo pronto")).toBeInTheDocument();
    expect(within(levelOne).queryByText("Módulo futuro")).not.toBeInTheDocument();
  });

  it("links an available module to its page and says it is available", () => {
    render(<Trail curriculum={curriculum} />);

    const link = screen.getByRole("link", { name: /Módulo pronto/ });
    expect(link).toHaveAttribute("href", "/modulos/pronto");
    expect(within(link).getByText("Disponível")).toBeInTheDocument();
  });

  it("does not link a module that is only announced, and says it is coming soon", () => {
    render(<Trail curriculum={curriculum} />);

    expect(screen.queryByRole("link", { name: /Módulo futuro/ })).not.toBeInTheDocument();
    expect(screen.getByText("Em breve")).toBeInTheDocument();
  });

  it("labels draft content with text, and not reviewed content without it", () => {
    render(<Trail curriculum={curriculum} />);

    expect(
      within(screen.getByRole("link", { name: /Módulo pronto/ })).getByText("Rascunho"),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("link", { name: /Módulo revisado/ })).queryByText("Rascunho"),
    ).not.toBeInTheDocument();
  });
});
