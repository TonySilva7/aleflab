import { Button } from "@/shared/ui/button";
import type { LayerId, Layers, ReadingMode } from "../viewmodel/useReadingViewModel";

const LAYER_LABELS: readonly { id: LayerId; label: string }[] = [
  { id: "vowels", label: "Vogais (niqqud)" },
  { id: "translit", label: "Transliteração" },
  { id: "meaning", label: "Significado de cada palavra" },
  { id: "highlights", label: "Destaques" },
  { id: "translation", label: "Tradução do versículo" },
];

interface ReadingControlsProps {
  mode: ReadingMode;
  layers: Layers;
  hasTranslation: boolean;
  onToggleLayer: (layer: LayerId) => void;
  onStartChecking: () => void;
  onBackToReading: () => void;
}

export function ReadingControls({
  mode,
  layers,
  hasTranslation,
  onToggleLayer,
  onStartChecking,
  onBackToReading,
}: ReadingControlsProps) {
  const isChecking = mode === "check";
  return (
    <div className="space-y-4">
      <div role="group" aria-label="Modo de leitura" className="flex flex-wrap gap-2">
        <Button
          variant={isChecking ? "outline" : "default"}
          aria-pressed={!isChecking}
          onClick={onBackToReading}
        >
          Ler sem ajuda
        </Button>
        <Button
          variant={isChecking ? "default" : "outline"}
          aria-pressed={isChecking}
          onClick={onStartChecking}
        >
          Conferir com ajuda
        </Button>
      </div>
      <fieldset className="space-y-2">
        <legend className="font-medium">Camadas</legend>
        {LAYER_LABELS.filter(({ id }) => id !== "translation" || hasTranslation).map(
          ({ id, label }) => {
            const isLocked = !isChecking && id !== "vowels";
            return (
              <label key={id} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={layers[id]}
                  disabled={isLocked}
                  onChange={() => onToggleLayer(id)}
                />
                <span className={isLocked ? "text-muted-foreground" : undefined}>{label}</span>
              </label>
            );
          },
        )}
        {!isChecking && (
          <p className="text-sm text-muted-foreground">
            Tente ler primeiro sem ajuda. Depois toque em “Conferir com ajuda”.
          </p>
        )}
      </fieldset>
    </div>
  );
}
