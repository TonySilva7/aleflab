import { splitHebrewRuns } from "@/shared/lib/splitHebrewRuns";
import { Hebrew } from "./Hebrew";

/** Portuguese text that may quote Hebrew; each Hebrew run is isolated for bidi. */
export function MixedText({ children }: { children: string }) {
  return splitHebrewRuns(children).map((segment, index) =>
    segment.kind === "hebrew" ? (
      <Hebrew key={index} inline className="text-[1.35em]">
        {segment.text}
      </Hebrew>
    ) : (
      segment.text
    ),
  );
}
