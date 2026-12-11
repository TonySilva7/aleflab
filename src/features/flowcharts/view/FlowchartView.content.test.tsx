import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FlowchartView } from "@/features/flowcharts/view/FlowchartView";
import { FLOWCHARTS } from "@/content/flowcharts";

/** Most of the steps are answered "no" at first, so the flowcharts that loop go around before they end. */
const NO_ANSWERS_BEFORE_YES = 8;
const MOST_STEPS_A_PATH_CAN_HAVE = 60;

describe.each(FLOWCHARTS)("mind map of the flowchart $id", (flowchart) => {
  it("opens all the way to a result, even when the path goes around, with no repeated keys", async () => {
    const user = userEvent.setup();
    const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(<FlowchartView flowchart={flowchart} />);
    const region = screen.getByRole("region", { name: "Mapa do fluxograma" });
    const stepText = () => document.querySelector("[aria-live]")!.textContent ?? "";

    for (
      let step = 0;
      step < MOST_STEPS_A_PATH_CAN_HAVE && !stepText().includes("Resultado");
      step += 1
    ) {
      // The ways out of the step the reader is at come right after its box in the map.
      const first = region.querySelector("[aria-current]")!.nextElementSibling as HTMLElement;
      const onlyWay = first.textContent?.includes("Continuar");
      const last = onlyWay ? first : (first.nextElementSibling as HTMLElement);
      await user.click(step < NO_ANSWERS_BEFORE_YES ? last : first);
    }

    expect(stepText()).toContain("Resultado");
    expect(within(region).getAllByText("você está aqui:")).toHaveLength(1);
    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
  });
});
