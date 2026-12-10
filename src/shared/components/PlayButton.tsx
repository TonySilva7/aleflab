"use client";

import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/utils";

// The same prefix as basePath in next.config.ts: URLs written by hand do not get it automatically.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Only one recording plays at a time: starting a new one stops the one that was playing. */
let playing: HTMLAudioElement | null = null;

interface PlayButtonProps {
  /** Path of the recording inside public/audio, for instance "letters/alef.mp3". */
  src: string;
  /** What the button does, said out loud by screen readers: "Ouvir a pronúncia de alef". */
  label: string;
  /** Text shown next to the icon; without it the button is just the icon. */
  text?: string;
  className?: string;
}

type Status = "idle" | "playing" | "failed";

/**
 * A button that plays one recording when it is pressed. Nothing is downloaded or played before
 * that, and pressing it again plays the recording from the start.
 */
export function PlayButton({ src, label, text, className }: PlayButtonProps) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const element = audio.current;
    return () => {
      element?.pause();
      if (playing === element) playing = null;
    };
  }, []);

  const play = () => {
    if (playing && playing !== audio.current) playing.pause();
    const element = (audio.current ??= new Audio(`${BASE_PATH}/audio/${src}`));
    element.onended = () => setStatus("idle");
    element.currentTime = 0;
    playing = element;
    setStatus("playing");
    element.play().catch(() => setStatus("failed"));
  };

  return (
    <>
      <button
        type="button"
        aria-label={label}
        onClick={play}
        className={cn(
          "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-medium text-card-foreground shadow-sm transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
          text ? "h-10 px-4" : "size-10",
          status === "playing" && "bg-tone-sage",
          className,
        )}
      >
        <Volume2 aria-hidden="true" className="size-5" />
        {text}
      </button>
      {status === "failed" && (
        <span role="alert" className="sr-only">
          Não foi possível tocar o áudio.
        </span>
      )}
    </>
  );
}
