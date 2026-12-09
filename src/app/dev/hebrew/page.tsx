import type { Metadata } from "next";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { Hebrew } from "@/shared/components/Hebrew";
import { ALPHABET_GLYPHS } from "./alphabetRange";

export const metadata: Metadata = {
  title: "Teste de fonte hebraica",
  robots: { index: false, follow: false },
};

// Temporary page to eyeball niqqud rendering; remove in Phase 7.
export default function HebrewFontTestPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Teste de fonte hebraica</h1>
      <p>
        Em uma frase em português, a palavra <Hebrew inline>{HEBREW_SAMPLES[0].text}</Hebrew> fica
        isolada do texto ao redor.
      </p>
      <section aria-labelledby="alphabet-heading" className="space-y-3">
        <h2 id="alphabet-heading" className="text-lg font-semibold">
          Alfabeto completo (U+05D0 a U+05EA)
        </h2>
        <ul className="grid grid-cols-4 gap-3 sm:grid-cols-6">
          {ALPHABET_GLYPHS.map(({ letter, codePoint }) => (
            <li key={codePoint} className="rounded-lg border border-border p-2 text-center">
              <Hebrew className="text-center text-5xl">{letter}</Hebrew>
              <span className="text-xs text-muted-foreground">{codePoint}</span>
            </li>
          ))}
        </ul>
      </section>
      <ul className="space-y-4">
        {HEBREW_SAMPLES.map((sample) => (
          <li key={sample.id} className="border-b border-border pb-3">
            <p className="text-xs text-muted-foreground">
              {sample.id} · spec {sample.specSection}
            </p>
            <Hebrew>{sample.text}</Hebrew>
          </li>
        ))}
      </ul>
    </section>
  );
}
