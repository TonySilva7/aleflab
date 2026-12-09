import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { Hebrew } from "./Hebrew";

const [firstSample] = HEBREW_SAMPLES;

describe("Hebrew", () => {
  it("renders a right-to-left Hebrew block", () => {
    render(<Hebrew>{firstSample.text}</Hebrew>);

    const element = screen.getByText(firstSample.text);
    expect(element).toHaveAttribute("lang", "he");
    expect(element).toHaveAttribute("dir", "rtl");
    expect(element.tagName).toBe("SPAN");
  });

  it("isolates the text with <bdi> when inline", () => {
    render(<Hebrew inline>{firstSample.text}</Hebrew>);

    const element = screen.getByText(firstSample.text);
    expect(element.tagName).toBe("BDI");
    expect(element).toHaveAttribute("lang", "he");
    expect(element).toHaveAttribute("dir", "rtl");
  });

  it.each(HEBREW_SAMPLES)("keeps $id exactly as written, without normalization", (sample) => {
    const { container } = render(<Hebrew>{sample.text}</Hebrew>);

    expect(container.textContent).toBe(sample.text);
  });
});
