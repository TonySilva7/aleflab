import { Hebrew } from "@/shared/components/Hebrew";
import { HIGHLIGHT_STYLES } from "./highlightStyle";
import type { WordView } from "../viewmodel/useReadingViewModel";

const MAQEF = "־";
const SOF_PASUK = "׃";

interface WordButtonProps {
  word: WordView;
  isInteractive: boolean;
  onSelect: (id: string) => void;
}

/** A word with its layers under it. It is a button only while checking, when it has details. */
export function WordButton({ word, isInteractive, onSelect }: WordButtonProps) {
  const [primary] = word.highlights;
  const written = `${word.text}${word.followedByMaqef ? MAQEF : ""}${word.endsVerse ? SOF_PASUK : ""}`;
  const content = (
    <>
      <Hebrew className={`px-1 text-4xl ${primary ? HIGHLIGHT_STYLES[primary.id] : ""}`}>
        {written}
      </Hebrew>
      {word.translit && <span className="text-sm">{word.translit}</span>}
      {word.meaning && <span className="text-xs text-muted-foreground">{word.meaning}</span>}
      {word.highlights.length > 0 && (
        <span className="text-xs">
          {word.highlights.map((highlight) => highlight.label).join(" · ")}
        </span>
      )}
    </>
  );
  const classes = "flex flex-col items-center gap-0.5 rounded-lg p-2";
  if (!isInteractive) return <span className={classes}>{content}</span>;
  return (
    <button
      type="button"
      aria-pressed={word.isSelected}
      onClick={() => onSelect(word.id)}
      className={`${classes} hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring ${word.isSelected ? "bg-muted ring-2 ring-ring" : ""}`}
    >
      {content}
    </button>
  );
}
