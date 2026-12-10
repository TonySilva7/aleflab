import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";

describe("SiteFooter", () => {
  it("says who made the site, with a heart", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toHaveTextContent("Desenvolvido com por Tony Silva");
    expect(screen.getByRole("img", { name: "amor" })).toHaveAttribute("src", "/emoji/2764.svg");
  });

  it("keeps the credit of the pictures that the license asks for", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("link", { name: "Twemoji" })).toHaveAttribute(
      "href",
      "https://github.com/jdecked/twemoji",
    );
    expect(screen.getByRole("link", { name: "CC BY 4.0" })).toBeInTheDocument();
  });
});
