import { useCallback, useRef } from "react";
import { MixedText } from "@/shared/components/MixedText";
import { cn } from "@/shared/lib/utils";
import type { Flowchart } from "../model/Flowchart";
import type { BranchPlacement, MapBranchItem, MapLayout, MapStepItem } from "../model/mapLayout";
import { summaryOf } from "../model/treeView";
import { nodeOf, type Choice } from "../model/walkthrough";
import { CHOICE_LABELS } from "../viewmodel/useFlowchartWalkthroughViewModel";

// Everything is drawn in one set of units, and the CSS variable --s says how big a unit is on the screen
// (see SCALE below): a narrow screen keeps the map inside the page, a wide one makes the text larger.
const STEP_WIDTH = 236;
const STEP_HEIGHT = 108;
const LINE_GAP = 64;
const WIDE_PILL_WIDTH = 104;
const NARROW_PILL_WIDTH = 72;
const PILL_HEIGHT = 32;
const SIDE_GAP = 14;
const PADDING = 6;
const TEXT_SIZE = 13;
/** Room kept between the two pills that are side by side below the current step. */
const PILL_SPACING = 10;

/** How many pixels a unit is: the map fits a phone at 1, and grows on wider screens so the text is easier to read. */
const SCALE = "[--s:0.92] min-[390px]:[--s:1] sm:[--s:1.15]";
const GROWING = "motion-safe:animate-in motion-safe:fade-in";

/** A length in units, turned into pixels by the scale of the screen. */
const unit = (value: number) => `calc(var(--s) * ${value}px)`;

interface Point {
  readonly x: number;
  readonly y: number;
}

const lineTop = (depth: number) => PADDING + depth * (STEP_HEIGHT + LINE_GAP);
const centerX = PADDING + STEP_WIDTH / 2;

/** The pill of a branch that is on the line down, or the only one below a step, has room for "Continuar". */
const pillWidthOf = (placement: BranchPlacement) =>
  placement === "taken" || placement === "below-only" ? WIDE_PILL_WIDTH : NARROW_PILL_WIDTH;

/** Where the center of the pill of a branch is. */
function pillCenterOf(placement: BranchPlacement, parentDepth: number): Point {
  const gapY = lineTop(parentDepth) + STEP_HEIGHT + LINE_GAP / 2;
  switch (placement) {
    case "taken":
    case "below-only":
      return { x: centerX, y: gapY };
    case "below-first":
      return { x: centerX - NARROW_PILL_WIDTH / 2 - PILL_SPACING / 2, y: gapY };
    case "below-second":
      return { x: centerX + NARROW_PILL_WIDTH / 2 + PILL_SPACING / 2, y: gapY };
    case "beside":
      return {
        x: PADDING + STEP_WIDTH + SIDE_GAP + NARROW_PILL_WIDTH / 2,
        y: lineTop(parentDepth + 1) + STEP_HEIGHT / 2,
      };
  }
}

/** The line from a step to its branch: straight down for the one taken, a soft curve for the others. */
function lineTo(branch: MapBranchItem): string {
  const top = lineTop(branch.parentDepth);
  const pill = pillCenterOf(branch.placement, branch.parentDepth);
  if (branch.placement === "taken")
    return `M ${centerX} ${top + STEP_HEIGHT} V ${lineTop(branch.parentDepth + 1)}`;
  if (branch.placement === "beside") {
    const start = { x: PADDING + STEP_WIDTH, y: top + STEP_HEIGHT / 2 };
    const left = pill.x - NARROW_PILL_WIDTH / 2;
    return `M ${start.x} ${start.y} C ${start.x + 30} ${start.y}, ${left - 30} ${pill.y}, ${left} ${pill.y}`;
  }
  const start = { x: centerX, y: top + STEP_HEIGHT };
  const end = pill.y - PILL_HEIGHT / 2;
  return `M ${start.x} ${start.y} C ${start.x} ${start.y + 14}, ${pill.x} ${end - 14}, ${pill.x} ${end}`;
}

function StepBox({
  item,
  flowchart,
  scrollIntoView,
}: {
  item: MapStepItem;
  flowchart: Flowchart;
  scrollIntoView: (element: HTMLElement | null) => void;
}) {
  const step = nodeOf(flowchart, item.id);
  if (!step) return null;
  return (
    <div
      ref={item.isCurrent ? scrollIntoView : undefined}
      aria-current={item.isCurrent ? "step" : undefined}
      style={{
        left: unit(PADDING),
        top: unit(lineTop(item.depth)),
        width: unit(STEP_WIDTH),
        height: unit(STEP_HEIGHT),
        fontSize: unit(TEXT_SIZE),
        padding: `${unit(8)} ${unit(12)}`,
      }}
      className={cn(
        "absolute flex items-center overflow-hidden rounded-xl border bg-background leading-snug",
        GROWING,
        item.isCurrent ? "border-2 border-foreground ring-4 ring-ring/40" : "border-foreground",
      )}
    >
      <span className="sr-only">{item.isCurrent ? "você está aqui:" : "já passou:"}</span>{" "}
      <span className="line-clamp-5">
        <MixedText>{summaryOf(step)}</MixedText>
      </span>
    </div>
  );
}

function BranchPill({
  item,
  onToggle,
}: {
  item: MapBranchItem;
  onToggle: (pathIndex: number, choice: Choice) => void;
}) {
  const center = pillCenterOf(item.placement, item.parentDepth);
  const width = pillWidthOf(item.placement);
  return (
    <button
      type="button"
      aria-expanded={item.isOpen}
      onClick={() => onToggle(item.parentDepth, item.choice)}
      style={{
        left: unit(center.x - width / 2),
        top: unit(center.y - PILL_HEIGHT / 2),
        width: unit(width),
        height: unit(PILL_HEIGHT),
        fontSize: unit(TEXT_SIZE),
      }}
      className={cn(
        "absolute inline-flex items-center justify-center gap-1.5 rounded-full border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        GROWING,
        item.isOpen
          ? "border-foreground bg-foreground text-background"
          : "border-dashed border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground",
      )}
    >
      <span aria-hidden="true">{item.isOpen ? "▾" : "▸"}</span>
      {CHOICE_LABELS[item.choice]}
    </button>
  );
}

interface FlowchartMapProps {
  flowchart: Flowchart;
  map: MapLayout;
  /** Takes the branch of the step at this position of the path, or closes it when it is the one that was taken. */
  onToggle: (pathIndex: number, choice: Choice) => void;
}

/**
 * The flowchart as a mind map that is born closed and opens downward as the reader decides. The steps
 * walked are a column joined by a thick line; each way out is a pill on that line (open) or beside it
 * (closed). The state is also written in words and in `aria-expanded`, so it does not depend on color.
 */
export function FlowchartMap({ flowchart, map, onToggle }: FlowchartMapProps) {
  const touched = useRef(false);
  // The map is only scrolled into view after the reader has touched it, never when the page opens.
  const scrollIntoView = useCallback((element: HTMLElement | null) => {
    if (touched.current) element?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
  }, []);
  const toggle = (pathIndex: number, choice: Choice) => {
    touched.current = true;
    onToggle(pathIndex, choice);
  };
  const rows = map.lastDepth + 1;
  const width = PADDING * 2 + STEP_WIDTH + SIDE_GAP + NARROW_PILL_WIDTH;
  const height =
    PADDING * 2 + rows * STEP_HEIGHT + (rows - 1) * LINE_GAP + (map.hasWaysOutBelow ? LINE_GAP : 0);
  const branches = map.items.filter((item): item is MapBranchItem => item.type === "branch");

  return (
    <div role="region" aria-label="Mapa do fluxograma" className={cn("overflow-x-auto", SCALE)}>
      <div className="relative mx-auto" style={{ width: unit(width), height: unit(height) }}>
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${width} ${height}`}
          className="absolute inset-0 size-full text-border"
        >
          {branches.map((branch) => (
            <path
              key={`${branch.parentDepth}-${branch.choice}`}
              d={lineTo(branch)}
              fill="none"
              stroke="currentColor"
              strokeWidth={branch.isOpen ? 3.5 : 1.5}
              strokeDasharray={branch.isOpen ? undefined : "4 4"}
              className={branch.isOpen ? "text-foreground" : undefined}
            />
          ))}
        </svg>
        {map.items.map((item) =>
          item.type === "step" ? (
            <StepBox
              key={`step-${item.depth}`}
              item={item}
              flowchart={flowchart}
              scrollIntoView={scrollIntoView}
            />
          ) : (
            <BranchPill key={`${item.parentDepth}-${item.choice}`} item={item} onToggle={toggle} />
          ),
        )}
      </div>
    </div>
  );
}
