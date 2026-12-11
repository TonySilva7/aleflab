import { describe, expect, it } from "vitest";
import { isActiveRoute } from "./isActiveRoute";

describe("isActiveRoute", () => {
  it("marks the trail on the home page, and on the modules and the readings that are reached from it", () => {
    expect(isActiveRoute("/", "/")).toBe(true);
    expect(isActiveRoute("/", "/modulos/alfabeto/")).toBe(true);
    expect(isActiveRoute("/", "/leitura/genesis-1-14-15/")).toBe(true);
  });

  it("does not mark the trail on the other sections", () => {
    expect(isActiveRoute("/", "/flashcards/")).toBe(false);
    expect(isActiveRoute("/", "/quiz/dagesh/")).toBe(false);
    expect(isActiveRoute("/", "/progresso/")).toBe(false);
  });

  it("marks a section on its own page and on the pages inside it, with or without the final slash", () => {
    expect(isActiveRoute("/flashcards", "/flashcards")).toBe(true);
    expect(isActiveRoute("/flashcards", "/flashcards/")).toBe(true);
    expect(isActiveRoute("/flashcards", "/flashcards/alphabet/")).toBe(true);
    expect(isActiveRoute("/quiz", "/quiz/dagesh/")).toBe(true);
  });

  it("does not mix up sections whose names start alike", () => {
    expect(isActiveRoute("/quiz", "/quizzes/")).toBe(false);
    expect(isActiveRoute("/", "/modulosx/")).toBe(false);
  });
});
