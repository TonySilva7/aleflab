import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HEBREW_SAMPLES } from "./hebrewSamples";

const SPEC_PATH = join(process.cwd(), "docs/spec/aleflab-spec.md");
const spec = readFileSync(SPEC_PATH, "utf8");

describe("HEBREW_SAMPLES", () => {
  it("is not empty", () => {
    expect(HEBREW_SAMPLES.length).toBeGreaterThan(0);
  });

  it.each(HEBREW_SAMPLES)("$id appears verbatim in the spec", (sample) => {
    expect(spec).toContain(sample.text);
  });

  it("has unique ids", () => {
    const ids = HEBREW_SAMPLES.map((sample) => sample.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
