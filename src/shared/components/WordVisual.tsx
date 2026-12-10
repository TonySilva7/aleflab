import { cn } from "@/shared/lib/utils";

interface WordVisualProps {
  /** Name of the picture in public/emoji, without ".svg". */
  code: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

// The same prefix as basePath in next.config.ts: plain <img> tags do not get it automatically.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const SIZES = { sm: "size-8 p-1", md: "size-12 p-2", lg: "size-20 p-3" } as const;

/**
 * A picture that helps to remember what a word means. It is decorative: the meaning is always
 * written next to it, so it is hidden from screen readers and never the only way to learn the word.
 */
export function WordVisual({ code, size = "md", className }: WordVisualProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-2xl bg-tone-cotton",
        SIZES[size],
        className,
      )}
    >
      {/* A plain img: the site is a static export, and these are tiny SVG files. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE_PATH}/emoji/${code}.svg`}
        alt=""
        className="size-full"
        loading="lazy"
        draggable={false}
      />
    </span>
  );
}
