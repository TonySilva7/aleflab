import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import type { Lesson } from "../model/Lesson";
import { LessonView } from "./LessonView";

const [word] = HEBREW_SAMPLES;

const lesson: Lesson = {
  id: "l1",
  title: "Minha lição",
  references: ["Fonte A, §1", "Fonte B"],
  blocks: [
    { type: "heading", text: "Um subtítulo" },
    { type: "paragraph", text: `A palavra ${word.text} é um exemplo.` },
    { type: "list", items: ["primeiro", "segundo"] },
    { type: "callout", kind: "atencao", text: "Cuidado aqui." },
    {
      type: "example",
      hebrew: word.text,
      translit: "av",
      meaning: "pai",
      reference: "Gênesis 1:1",
    },
    {
      type: "table",
      caption: "Uma tabela",
      headers: ["Letra", "Nome"],
      rows: [[word.text, "nome"]],
    },
  ],
};

describe("LessonView", () => {
  it("shows the title and every kind of block", () => {
    render(<LessonView lesson={lesson} />);

    expect(screen.getByRole("heading", { name: "Minha lição" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Um subtítulo" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText(/Cuidado aqui/)).toBeInTheDocument();
    expect(screen.getByText(/pai · Gênesis 1:1|av · pai · Gênesis 1:1/)).toBeInTheDocument();
  });

  it("isolates the Hebrew inside a sentence with bdi", () => {
    const { container } = render(<LessonView lesson={lesson} />);

    expect(container.querySelectorAll("p bdi[lang='he']").length).toBeGreaterThanOrEqual(1);
  });

  it("names the kind of callout with a word, not only a style", () => {
    render(<LessonView lesson={lesson} />);

    expect(screen.getByText("Atenção.")).toBeInTheDocument();
  });

  it("builds an accessible table with a caption and column headers", () => {
    render(<LessonView lesson={lesson} />);

    expect(screen.getByRole("table", { name: "Uma tabela" })).toBeInTheDocument();
    expect(screen.getAllByRole("columnheader").map((header) => header.textContent)).toEqual([
      "Letra",
      "Nome",
    ]);
  });

  it("tells where the facts come from", () => {
    render(<LessonView lesson={lesson} />);

    expect(screen.getByText("De onde vem: Fonte A, §1; Fonte B.")).toBeInTheDocument();
  });

  it("omits the source line when there is none", () => {
    render(<LessonView lesson={{ ...lesson, references: [] }} />);

    expect(screen.queryByText(/De onde vem/)).not.toBeInTheDocument();
  });

  it("shows a table cell that is only Hebrew large, so a child can see the sign", () => {
    render(<LessonView lesson={lesson} />);

    const cell = screen
      .getAllByRole("cell")
      .find((candidate) => candidate.textContent === word.text);
    expect(cell?.querySelector("[lang='he']")?.className).toContain("text-4xl");
  });
});
