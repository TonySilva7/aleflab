import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { InMemoryProgressRepository } from "@/features/progress/model/InMemoryProgressRepository";
import { aCardProgress, aSnapshotOf } from "@/features/progress/model/testing/aCardProgress";
import { aCard, aDeck } from "../model/testing/builders";
import { createWrapper, FakeClock } from "../viewmodel/testing/providers";
import { StudyScreen } from "./StudyScreen";

const deck = aDeck(
  aCard({ id: "a", kind: "vocab", front: HEBREW_SAMPLES[0].text, back: "av · pai" }),
  aCard({ id: "b", kind: "vocab", front: HEBREW_SAMPLES[1].text, back: "ben · filho" }),
);

let repository: InMemoryProgressRepository;

function renderScreen() {
  const clock = new FakeClock(new Date(2026, 0, 10, 9, 0));
  const Wrapper = createWrapper(repository, clock);
  return render(<StudyScreen deck={deck} />, { wrapper: Wrapper });
}

const flipButton = () => screen.getByRole("button", { name: /virar o cartão/i });

beforeEach(() => {
  repository = new InMemoryProgressRepository();
});

describe("StudyScreen", () => {
  it("shows the Hebrew word first and keeps the answer and the ratings locked", () => {
    renderScreen();

    expect(screen.getByText(HEBREW_SAMPLES[0].text)).toHaveAttribute("lang", "he");
    expect(screen.getByText("av · pai").closest("[aria-hidden]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByRole("button", { name: "Acertei" })).toBeDisabled();
    expect(screen.getByText(/Cartão 1 de 2/)).toBeInTheDocument();
  });

  it("flips the card with a click and unlocks the ratings", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(flipButton());

    expect(screen.getByText("av · pai")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Acertei" })).toBeEnabled();
  });

  it("turns the card around: the back becomes the face seen by screen readers, and it is announced", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(flipButton());

    expect(screen.getByText("av · pai").closest("[aria-hidden]")).toHaveAttribute(
      "aria-hidden",
      "false",
    );
    expect(screen.getByText(HEBREW_SAMPLES[0].text).closest("[aria-hidden]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByRole("status")).toHaveTextContent("Verso: av · pai");
  });

  it.each(["{Enter}", " "])("flips the focused card with the key %j", async (key) => {
    const user = userEvent.setup();
    renderScreen();
    expect(flipButton()).toHaveFocus();

    await user.keyboard(key);

    expect(screen.getByText("av · pai")).toBeInTheDocument();
  });

  it("rates with the mouse and moves to the next card, which receives focus", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(flipButton());
    await user.click(screen.getByRole("button", { name: "Acertei" }));

    expect(screen.getByText(HEBREW_SAMPLES[1].text)).toBeInTheDocument();
    expect(screen.getByText(/Cartão 2 de 2/)).toBeInTheDocument();
    expect(flipButton()).toHaveFocus();
    expect(repository.load().cards.a.box).toBe(2);
  });

  it("rates with the keys 1 to 4 once the card is flipped", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.keyboard("{Enter}");
    await user.keyboard("1");

    expect(repository.load().cards.a).toMatchObject({ box: 1, wrong: 1 });
    expect(screen.getByText(/Cartão 2 de 2/)).toBeInTheDocument();
  });

  it("ignores the rating keys while the card is face down", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.keyboard("3");

    expect(repository.load().cards).toEqual({});
    expect(screen.getByText(/Cartão 1 de 2/)).toBeInTheDocument();
  });

  it("announces the end of the session after the last card", async () => {
    const user = userEvent.setup();
    renderScreen();

    for (let reviewed = 0; reviewed < deck.cards.length; reviewed += 1) {
      await user.keyboard("{Enter}");
      await user.keyboard("3");
    }

    expect(screen.getByRole("status")).toHaveTextContent("Sessão concluída");
  });

  it("tells the learner nothing is due and offers to study everything", async () => {
    const user = userEvent.setup();
    const later = new Date(2026, 0, 20).toISOString();
    repository.save(
      aSnapshotOf(...["a", "b"].map((cardId) => aCardProgress({ cardId, dueAt: later }))),
    );
    renderScreen();

    expect(screen.getByRole("status")).toHaveTextContent("Nada para revisar hoje");
    await user.click(screen.getByRole("button", { name: "Estudar tudo mesmo assim" }));

    expect(screen.getByText(/Estudando tudo · Cartão 1 de 2/)).toBeInTheDocument();
  });
});
