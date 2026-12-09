import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import type { GlossaryTerm } from "../model/GlossaryTerm";
import { GlossaryScreen } from "./GlossaryScreen";

const terms: GlossaryTerm[] = [
  {
    id: "a",
    term: "Maqef",
    definition: "Um tracinho que liga duas palavras.",
    moduleId: "marcadores",
  },
  { id: "b", term: "Mapik", definition: "Um ponto no he do fim.", moduleId: "marcadores" },
];

it("lists the terms with a link to the module that teaches each one", () => {
  render(<GlossaryScreen terms={terms} />);

  expect(screen.getByText("Maqef")).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: "Ver o módulo" })[0]).toHaveAttribute(
    "href",
    "/modulos/marcadores",
  );
  expect(screen.getByRole("status")).toHaveTextContent("2 termos");
});

it("filters while typing and says how many were found", async () => {
  const user = userEvent.setup();
  render(<GlossaryScreen terms={terms} />);

  await user.type(screen.getByLabelText("Procurar um termo"), "mapik");

  expect(screen.queryByText("Maqef")).not.toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("1 de 2 termos");
});

it("tells the learner when nothing matches", async () => {
  const user = userEvent.setup();
  render(<GlossaryScreen terms={terms} />);

  await user.type(screen.getByLabelText("Procurar um termo"), "zzz");

  expect(screen.getByText(/Nenhum termo encontrado/)).toBeInTheDocument();
});
