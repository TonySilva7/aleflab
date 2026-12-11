import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const pathname = vi.hoisted(() => ({ current: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));
vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: () => undefined }),
}));

import { SiteHeader } from "./SiteHeader";

beforeEach(() => {
  pathname.current = "/";
});

describe("SiteHeader", () => {
  it("lists the five sections of the site", () => {
    render(<SiteHeader />);

    const names = screen.getAllByRole("link").map((link) => link.textContent);
    expect(names).toEqual(["AlefLab", "Trilha", "Flash cards", "Quiz", "Progresso", "Glossário"]);
  });

  it("marks the section of the open page as the current one, and only that one", () => {
    pathname.current = "/flashcards/alphabet/";
    render(<SiteHeader />);

    const current = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("aria-current") === "page");
    expect(current.map((link) => link.textContent)).toEqual(["Flash cards"]);
  });

  it("marks the trail on a page of a module", () => {
    pathname.current = "/modulos/vogais/";
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: "Trilha" })).toHaveAttribute("aria-current", "page");
  });
});

describe("SiteHeader position", () => {
  it("stays at the top of the page while it scrolls, above the content", () => {
    render(<SiteHeader />);

    const header = screen.getByRole("banner");
    expect(header.className).toMatch(/\bsticky\b/);
    expect(header.className).toMatch(/\btop-0\b/);
    expect(header.className).toMatch(/\bz-40\b/);
  });
});
