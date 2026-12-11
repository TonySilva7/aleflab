import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";
import { SITE_MENU } from "./siteMenu";

describe("SiteFooter", () => {
  it("says who made the site, with a heart", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toHaveTextContent("Desenvolvido com por Tony Silva");
    expect(screen.getByRole("img", { name: "amor" })).toHaveAttribute("src", "/emoji/2764.svg");
  });

  it("is a band with three named blocks: what the site is, the navigation and the sources", () => {
    render(<SiteFooter />);

    const names = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect(names).toEqual(["AlefLab", "Navegue", "Fontes e créditos"]);
  });

  it("repeats the sections of the menu of the header, as links", () => {
    render(<SiteFooter />);

    const menu = screen.getByRole("navigation");
    const links = within(menu).getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual(SITE_MENU.map((item) => item.label));
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      SITE_MENU.map((item) => item.href),
    );
  });

  it("credits the sources of the content with the license that each one asks for", () => {
    render(<SiteFooter />);

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", { name: "Open Scriptures Hebrew Bible Project" }),
    ).toHaveAttribute("href", "https://github.com/openscriptures/morphhb");
    expect(within(footer).getByRole("link", { name: "Twemoji" })).toHaveAttribute(
      "href",
      "https://github.com/jdecked/twemoji",
    );
    expect(footer).toHaveTextContent("CC BY 4.0");
    expect(footer).toHaveTextContent("domínio público");
    expect(footer).toHaveTextContent("© Twitter, Inc. e colaboradores");
  });

  it("links to the code of the project", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("link", { name: "Código no GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/TonySilva7/aleflab",
    );
  });
});
