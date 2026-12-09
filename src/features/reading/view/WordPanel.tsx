import { Hebrew } from "@/shared/components/Hebrew";
import { MixedText } from "@/shared/components/MixedText";
import type { WordDetail } from "../viewmodel/useReadingViewModel";

export function WordPanel({ detail }: { detail: WordDetail | undefined }) {
  return (
    <section
      aria-live="polite"
      aria-label="Detalhes da palavra"
      className="space-y-3 rounded-xl border border-border p-4"
    >
      {!detail ? (
        <p className="text-muted-foreground">
          Toque numa palavra do texto para ver os detalhes dela.
        </p>
      ) : (
        <>
          <Hebrew className="text-center text-5xl">{detail.text}</Hebrew>
          <p className="text-center">
            {detail.translit}
            {detail.meaning && ` · ${detail.meaning}`}
          </p>
          <h3 className="font-medium">As partes da palavra</h3>
          <ul className="space-y-1 text-sm">
            {detail.parts.map((part) => (
              <li key={part.text + part.description}>
                <Hebrew inline>{part.text}</Hebrew> ({part.translit}): {part.description}
              </li>
            ))}
          </ul>
          {detail.dictionary && (
            <p className="text-sm">
              Forma do dicionário: <Hebrew inline>{detail.dictionary.hebrew}</Hebrew>
              {detail.dictionary.root && (
                <>
                  . Raiz: <Hebrew inline>{Array.from(detail.dictionary.root).join(" ")}</Hebrew>
                </>
              )}
              {detail.dictionary.glossEn && (
                <span className="text-muted-foreground">
                  {" "}
                  (glosa original, em inglês: {detail.dictionary.glossEn})
                </span>
              )}
            </p>
          )}
          {detail.observations.length > 0 && (
            <>
              <h3 className="font-medium">O que observar</h3>
              <ul className="list-disc space-y-1 ps-6 text-sm">
                {detail.observations.map((observation) => (
                  <li key={observation}>
                    <MixedText>{observation}</MixedText>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </section>
  );
}
