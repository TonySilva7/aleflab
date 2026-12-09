import { act, renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import type { GlossaryTerm } from "../model/GlossaryTerm";
import { useGlossaryViewModel } from "./useGlossaryViewModel";

const terms: GlossaryTerm[] = [
  { id: "b", term: "Beta", definition: "segunda", moduleId: "m" },
  { id: "a", term: "Alfa", definition: "primeira", moduleId: "m" },
];

it("starts with every term sorted", () => {
  const { result } = renderHook(() => useGlossaryViewModel(terms));

  expect(result.current.found.map((term) => term.id)).toEqual(["a", "b"]);
  expect(result.current.total).toBe(2);
});

it("narrows the terms as the learner types", () => {
  const { result } = renderHook(() => useGlossaryViewModel(terms));

  act(() => result.current.setQuery("segunda"));

  expect(result.current.found.map((term) => term.id)).toEqual(["b"]);
  expect(result.current.query).toBe("segunda");
});
