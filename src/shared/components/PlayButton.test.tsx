import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PlayButton } from "./PlayButton";

class FakeAudio {
  static created: FakeAudio[] = [];
  static rejects = false;
  currentTime = 0;
  onended: (() => void) | null = null;
  play = vi.fn(() =>
    FakeAudio.rejects ? Promise.reject(new Error("blocked")) : Promise.resolve(),
  );
  pause = vi.fn();
  constructor(public src: string) {
    FakeAudio.created.push(this);
  }
}

beforeEach(() => {
  FakeAudio.created = [];
  FakeAudio.rejects = false;
  vi.stubGlobal("Audio", FakeAudio);
});

afterEach(() => vi.unstubAllGlobals());

describe("PlayButton", () => {
  it("downloads and plays nothing until it is pressed", () => {
    render(<PlayButton src="letters/alef.mp3" label="Ouvir a pronúncia de alef" />);

    expect(FakeAudio.created).toHaveLength(0);
  });

  it("plays the recording of its path when pressed", async () => {
    const user = userEvent.setup();
    render(<PlayButton src="letters/alef.mp3" label="Ouvir a pronúncia de alef" />);

    await user.click(screen.getByRole("button", { name: "Ouvir a pronúncia de alef" }));

    expect(FakeAudio.created).toHaveLength(1);
    expect(FakeAudio.created[0].src).toBe("/audio/letters/alef.mp3");
    expect(FakeAudio.created[0].play).toHaveBeenCalledOnce();
  });

  it("plays again from the start when pressed again, with the same audio element", async () => {
    const user = userEvent.setup();
    render(<PlayButton src="letters/alef.mp3" label="Ouvir" />);
    const button = screen.getByRole("button", { name: "Ouvir" });

    await user.click(button);
    FakeAudio.created[0].currentTime = 0.5;
    await user.click(button);

    expect(FakeAudio.created).toHaveLength(1);
    expect(FakeAudio.created[0].currentTime).toBe(0);
    expect(FakeAudio.created[0].play).toHaveBeenCalledTimes(2);
  });

  it("stops the recording that was playing when another one starts", async () => {
    const user = userEvent.setup();
    render(
      <>
        <PlayButton src="letters/alef.mp3" label="Ouvir alef" />
        <PlayButton src="letters/bet.mp3" label="Ouvir bet" />
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Ouvir alef" }));
    await user.click(screen.getByRole("button", { name: "Ouvir bet" }));

    expect(FakeAudio.created[0].pause).toHaveBeenCalled();
    expect(FakeAudio.created[1].play).toHaveBeenCalled();
  });

  it("tells the learner when the audio cannot be played", async () => {
    FakeAudio.rejects = true;
    const user = userEvent.setup();
    render(<PlayButton src="letters/alef.mp3" label="Ouvir" />);

    await user.click(screen.getByRole("button", { name: "Ouvir" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível tocar o áudio");
  });

  it("can show a text next to the icon, and keeps the spoken label", () => {
    render(<PlayButton src="passages/x.mp3" label="Ouvir a leitura do trecho" text="Ouvir" />);

    expect(screen.getByRole("button", { name: "Ouvir a leitura do trecho" })).toHaveTextContent(
      "Ouvir",
    );
  });
});
