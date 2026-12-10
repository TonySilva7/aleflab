import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import type { Card } from "../model/Card";
import { FlashcardCard } from "./FlashcardCard";

const hebrew = HEBREW_SAMPLES[0].text;
const card = (overrides: Partial<Card> = {}): Card => ({
  id: "c1",
  deckId: "d",
  kind: "vocab",
  front: hebrew,
  back: `Forma final da letra mem (${hebrew}).`,
  ...overrides,
});

describe("FlashcardCard back", () => {
  it("keeps a sentence with Hebrew in it as one piece of text, with no line break around the Hebrew", () => {
    render(<FlashcardCard card={card()} isFlipped onFlip={() => undefined} />);

    const hebrewInSentence = screen
      .getAllByText(hebrew)
      .find((element) => element.closest("[aria-hidden=false]"));
    const parent = hebrewInSentence?.parentElement;

    // The sentence and the Hebrew share one plain wrapper; a flex wrapper would put each in its own line.
    expect(parent?.textContent).toContain("Forma final da letra mem (");
    expect(parent?.className ?? "").not.toMatch(/\bflex\b/);
  });

  it("shows the picture of the word above the text, when the card has one", () => {
    const { container } = render(
      <FlashcardCard card={card({ visual: "1f411" })} isFlipped onFlip={() => undefined} />,
    );

    expect(container.querySelector("img[src$='/emoji/1f411.svg']")).not.toBeNull();
  });
});
