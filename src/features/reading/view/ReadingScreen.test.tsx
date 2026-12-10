import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { GENESIS_PASSAGES } from "@/content/passages/genesis1";
import { READING_NOTES } from "@/content/reading/notes";
import { PASSAGE_TRANSLATIONS } from "@/content/reading/translations";
import { ReadingScreen } from "./ReadingScreen";

const passage = GENESIS_PASSAGES[1];
const renderScreen = () =>
  render(
    <ReadingScreen
      passage={passage}
      notes={READING_NOTES}
      translation={PASSAGE_TRANSLATIONS[passage.id]}
    />,
  );

describe("ReadingScreen", () => {
  it("starts with the Hebrew only and invites the learner to read first", () => {
    renderScreen();

    expect(screen.getByRole("button", { name: "Ler sem ajuda" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByText(/Tente ler primeiro sem ajuda/)).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Transliteração" })).toBeDisabled();
    expect(screen.queryByText("Tradução livre")).not.toBeInTheDocument();
  });

  it("does not make the words buttons while reading without help", () => {
    renderScreen();

    expect(screen.queryByRole("button", { name: /vayomer/ })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });

  it("lets the learner hide the vowels while reading", async () => {
    const user = userEvent.setup();
    const { container } = renderScreen();
    const before = container.textContent;

    await user.click(screen.getByRole("checkbox", { name: "Vogais (niqqud)" }));

    expect(container.textContent).not.toBe(before);
  });

  it("shows the layers, the legend and the translation after 'Conferir com ajuda'", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(screen.getByRole("button", { name: "Conferir com ajuda" }));

    expect(screen.getByRole("checkbox", { name: "Transliteração" })).toBeEnabled();
    expect(screen.getByText("vayomer")).toBeInTheDocument();
    expect(screen.getByText("O que cada destaque quer dizer")).toBeInTheDocument();
    expect(screen.getByText("Tradução livre")).toBeInTheDocument();
  });

  it("names each highlight with text and a style, in the legend", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(screen.getByRole("button", { name: "Conferir com ajuda" }));

    const legend = screen.getByRole("region", { name: "O que cada destaque quer dizer" });
    for (const label of ["artigo", "patach furtivo", "maqef", "bet com dagesh", "bet sem dagesh"]) {
      expect(within(legend).getByText(label)).toBeInTheDocument();
    }
  });

  it("opens the panel of a word with what to observe, and closes it on the second press", async () => {
    const user = userEvent.setup();
    renderScreen();
    await user.click(screen.getByRole("button", { name: "Conferir com ajuda" }));

    const word = screen.getAllByRole("button", { name: /birkia/ })[0];
    await user.click(word);

    const panel = screen.getByRole("region", { name: "Detalhes da palavra" });
    expect(within(panel).getByText("As partes da palavra")).toBeInTheDocument();
    expect(within(panel).getByText(/O ayin do fim não se ouve/)).toBeInTheDocument();
    expect(word).toHaveAttribute("aria-pressed", "true");

    await user.click(word);
    expect(
      within(screen.getByRole("region", { name: "Detalhes da palavra" })).getByText(
        /Toque numa palavra/,
      ),
    ).toBeInTheDocument();
  });

  it("can go back to reading without help", async () => {
    const user = userEvent.setup();
    renderScreen();
    await user.click(screen.getByRole("button", { name: "Conferir com ajuda" }));

    await user.click(screen.getByRole("button", { name: "Ler sem ajuda" }));

    expect(screen.queryByText("vayomer")).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Detalhes da palavra" })).not.toBeInTheDocument();
  });
});

describe("ReadingScreen: recording of a word", () => {
  const wordAudio = { birkia: "verbs/x.mp3" };

  it("offers to hear a word that has a recording, once the word is chosen", async () => {
    const user = userEvent.setup();
    render(
      <ReadingScreen
        passage={passage}
        notes={READING_NOTES}
        translation={PASSAGE_TRANSLATIONS[passage.id]}
        wordAudio={wordAudio}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Conferir com ajuda" }));

    await user.click(screen.getAllByRole("button", { name: /birkia/ })[0]);

    expect(screen.getByRole("button", { name: "Ouvir a pronúncia de birkia" })).toBeInTheDocument();
  });

  it("offers nothing for a word without a recording", async () => {
    const user = userEvent.setup();
    render(
      <ReadingScreen
        passage={passage}
        notes={READING_NOTES}
        translation={PASSAGE_TRANSLATIONS[passage.id]}
        wordAudio={wordAudio}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Conferir com ajuda" }));

    await user.click(screen.getAllByRole("button", { name: /vayomer/ })[0]);

    expect(screen.queryByRole("button", { name: /Ouvir a pronúncia/ })).not.toBeInTheDocument();
  });
});
