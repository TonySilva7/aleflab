import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";

interface HebrewProps extends Omit<ComponentProps<"span">, "lang" | "dir" | "children"> {
  /** Hebrew text exactly as in the content data; it is rendered untouched. */
  children: string;
  /**
   * Use inside a Portuguese sentence. Wraps the text in <bdi> so the bidi
   * algorithm isolates it from the surrounding text.
   */
  inline?: boolean;
}

const HEBREW_TEXT_CLASSES = "font-hebrew text-2xl leading-relaxed";

export function Hebrew({ children, inline = false, className, ...rest }: HebrewProps) {
  if (inline) {
    return (
      <bdi lang="he" dir="rtl" className={cn(HEBREW_TEXT_CLASSES, className)} {...rest}>
        {children}
      </bdi>
    );
  }
  return (
    <span lang="he" dir="rtl" className={cn("block", HEBREW_TEXT_CLASSES, className)} {...rest}>
      {children}
    </span>
  );
}
