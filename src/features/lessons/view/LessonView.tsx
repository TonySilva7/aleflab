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
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="pb-2 text-start font-medium">{block.caption}</caption>
            <thead>
              <tr>
                {block.audio && (
                  <th scope="col" className="w-12 border-b border-border p-1 text-start">
                    <span className="sr-only">Ouvir</span>
                  </th>
                )}
                {block.icons && (
                  <th scope="col" className="w-10 border-b border-border p-1 text-start">
                    <span className="sr-only">Imagem</span>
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
                  {block.audio && (
                    <td className="border-b border-border p-1 align-middle">
                      {block.audio[rowIndex] && (
                        <PlayButton
                          src={block.audio[rowIndex]}
                          label={`Ouvir a pronúncia: ${row.join(", ")}`}
                          className="size-8"
                        />
                      )}
                    </td>
                  )}
                  {block.icons && (
                    <td className="border-b border-border p-1 align-middle">
                      {block.icons[rowIndex] && (
                        <WordVisual code={block.icons[rowIndex]} size="sm" />
                      )}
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
