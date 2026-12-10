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

describe("FlashcardCard audio", () => {
  const withAudio = card({ back: "alef · Quase sem som.", audio: "letters/alef.mp3" });

  it("does not offer the recording before the card is turned, so the name is not given away", () => {
    render(<FlashcardCard card={withAudio} isFlipped={false} onFlip={() => undefined} />);

    expect(screen.queryByRole("button", { name: /Ouvir a pronúncia/ })).not.toBeInTheDocument();
  });

  it("offers the recording once the card is turned", () => {
    render(<FlashcardCard card={withAudio} isFlipped onFlip={() => undefined} />);

    expect(
      screen.getByRole("button", { name: "Ouvir a pronúncia: alef · Quase sem som." }),
    ).toBeInTheDocument();
  });

  it("offers nothing for a card that has no recording", () => {
    render(<FlashcardCard card={card()} isFlipped onFlip={() => undefined} />);

    expect(screen.queryByRole("button", { name: /Ouvir a pronúncia/ })).not.toBeInTheDocument();
  });

  it("keeps the listen button outside the button that turns the card", () => {
    render(<FlashcardCard card={withAudio} isFlipped onFlip={() => undefined} />);

    const listen = screen.getByRole("button", { name: /Ouvir a pronúncia/ });
    expect(listen.closest("button[aria-expanded]")).toBeNull();
  });
});
