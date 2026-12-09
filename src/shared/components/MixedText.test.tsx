import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { HEBREW_SAMPLES } from "@/content/hebrewSamples";
import { MixedText } from "./MixedText";

const [word] = HEBREW_SAMPLES;

it("wraps Hebrew in an isolated right-to-left element and leaves Portuguese as is", () => {
  const { container } = render(
    <p>
      <MixedText>{`Palavra ${word.text} aqui`}</MixedText>
    </p>,
  );

  const hebrew = container.querySelector("bdi");
  expect(hebrew).toHaveAttribute("lang", "he");
  expect(hebrew).toHaveAttribute("dir", "rtl");
  expect(hebrew?.textContent).toBe(word.text);
  expect(container.textContent).toBe(`Palavra ${word.text} aqui`);
});

it("renders plain text without any wrapper", () => {
  const { container } = render(
    <p>
      <MixedText>Só português</MixedText>
    </p>,
  );

  expect(container.querySelector("bdi")).toBeNull();
});
