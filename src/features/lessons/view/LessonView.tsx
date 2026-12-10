import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import { PlayButton } from "@/shared/components/PlayButton";
import { WordVisual } from "@/shared/components/WordVisual";
import { isHebrewOnly } from "@/shared/lib/isHebrewOnly";
import type { CalloutKind, Lesson, LessonBlock } from "../model/Lesson";

const CALLOUT_TITLES: Readonly<Record<CalloutKind, string>> = {
  dica: "Dica",
  atencao: "Atenção",
  excecao: "Exceção",
};

type TableBlock = Extract<LessonBlock, { type: "table" }>;

/** A table of the lesson. A column on the left holds the recording and the picture of a row, when it has any. */
function LessonTable({ block }: { block: TableBlock }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <caption className="pb-2 text-start font-medium">{block.caption}</caption>
        <thead>
          <tr>
            {(block.audio || block.icons) && (
              <th scope="col" className="border-b border-border p-1 text-start">
                <span className="sr-only">{block.audio ? "Ouvir" : "Imagem"}</span>
              </th>
            )}
            {block.headers.map((header) => (
              <th key={header} scope="col" className="border-b border-border p-2 text-start">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={row.join("|")}>
              {(block.audio || block.icons) && (
                <td className="border-b border-border p-1 align-middle">
                  {/* The recording and the picture of the word share one narrow column. */}
                  <div className="flex items-center gap-1">
                    {block.audio?.[rowIndex] && (
                      <PlayButton
                        src={block.audio[rowIndex]}
                        label={`Ouvir a pronúncia: ${row.join(", ")}`}
                        className="size-8"
                      />
                    )}
                    {block.icons?.[rowIndex] && (
                      <WordVisual code={block.icons[rowIndex]} size="sm" />
                    )}
                  </div>
                </td>
              )}
              {row.map((cell, index) => (
                <td key={index} className="border-b border-border p-2 align-top">
                  {isHebrewOnly(cell) ? (
                    <Hebrew className="text-center text-4xl">{cell}</Hebrew>
                  ) : (
                    <MixedText>{cell}</MixedText>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "heading":
      return <h3 className="pt-2 text-lg font-semibold">{block.text}</h3>;
    case "paragraph":
      return (
        <p className="leading-relaxed">
          <MixedText>{block.text}</MixedText>
        </p>
      );
    case "list":
      return (
        <ul className="list-disc space-y-1 ps-6">
          {block.items.map((item) => (
            <li key={item}>
              <MixedText>{item}</MixedText>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside className="rounded-lg border border-border bg-muted p-3">
          <strong>{CALLOUT_TITLES[block.kind]}.</strong> <MixedText>{block.text}</MixedText>
        </aside>
      );
    case "example":
      return (
        <figure className="space-y-1 rounded-lg border border-border p-3">
          <Hebrew className="text-center text-4xl">{block.hebrew}</Hebrew>
          <figcaption className="text-center text-sm text-muted-foreground">
            {block.translit} · {block.meaning}
            {block.reference && ` · ${block.reference}`}
          </figcaption>
        </figure>
      );
    case "table":
      return <LessonTable block={block} />;
  }
}

export function LessonView({ lesson }: { lesson: Lesson }) {
  return (
    <section aria-labelledby={`lesson-${lesson.id}`} className="space-y-4">
      <h2 id={`lesson-${lesson.id}`} className="text-2xl font-semibold">
        {lesson.title}
      </h2>
      {lesson.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
      {lesson.references.length > 0 && (
        <p className="text-sm text-muted-foreground">
          De onde vem: {lesson.references.join("; ")}.
        </p>
      )}
    </section>
  );
}
