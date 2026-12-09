import { HIGHLIGHTS } from "../model/highlights";
import { HIGHLIGHT_STYLES } from "./highlightStyle";

export function HighlightLegend() {
  return (
    <section aria-labelledby="legend-title" className="space-y-2">
      <h3 id="legend-title" className="font-medium">
        O que cada destaque quer dizer
      </h3>
      <ul className="space-y-3">
        {HIGHLIGHTS.map(({ id, label, hint }) => (
          <li key={id} className="grid grid-cols-[9rem_1fr] items-baseline gap-3 text-sm">
            <span className={`justify-self-start px-1 pb-2 ${HIGHLIGHT_STYLES[id]}`}>{label}</span>
            <span>{hint}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
