// @vitest-environment node
import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";
import { boundaries } from "./boundaries.mjs";

const linter = new ESLint({ overrideConfigFile: true, overrideConfig: boundaries });

async function boundaryViolations(filePath: string, code: string): Promise<string[]> {
  const [result] = await linter.lintText(code, { filePath });
  return result.messages.map((message) => message.ruleId ?? "parse-error");
}

const MODEL = "src/features/progress/model/Example.ts";
const VIEWMODEL = "src/features/progress/viewmodel/useExampleViewModel.ts";
const VIEW = "src/features/progress/view/Example.tsx";
const SHARED_COMPONENT = "src/shared/components/Example.tsx";
const INFRA = "src/shared/infra/Example.ts";
const CONTENT = "src/content/example.ts";

describe("MVVM boundaries", () => {
  describe.each([
    ["model imports React", MODEL, 'import { useState } from "react";'],
    ["model imports Next", MODEL, 'import { useRouter } from "next/navigation";'],
    ["model imports a ViewModel", MODEL, 'import { x } from "../viewmodel/useExampleViewModel";'],
    ["model imports a View", MODEL, 'import { x } from "@/features/progress/view/Example";'],
    ["model imports infra", MODEL, 'import { x } from "@/shared/infra/Example";'],
    ["model uses window", MODEL, "export const width = window.innerWidth;"],
    ["model uses localStorage", MODEL, 'export const raw = localStorage.getItem("k");'],
    ["viewmodel imports a View", VIEWMODEL, 'import { x } from "../view/Example";'],
    ["viewmodel imports infra", VIEWMODEL, 'import { x } from "@/shared/infra/Example";'],
    ["viewmodel uses localStorage", VIEWMODEL, 'export const raw = localStorage.getItem("k");'],
    ["view imports infra", VIEW, 'import { x } from "@/shared/infra/Example";'],
    ["view uses localStorage", VIEW, 'export const raw = localStorage.getItem("k");'],
    [
      "shared UI imports a feature",
      SHARED_COMPONENT,
      'import { x } from "@/features/progress/model/CardProgress";',
    ],
    ["infra imports React", INFRA, 'import { useState } from "react";'],
    ["infra imports a View", INFRA, 'import { x } from "@/features/progress/view/Example";'],
    ["content imports React", CONTENT, 'import { useState } from "react";'],
  ])("forbids: %s", (_name, filePath, code) => {
    it("reports a boundary violation", async () => {
      const violations = await boundaryViolations(filePath, code);

      expect(violations).toContainEqual(expect.stringMatching(/^no-restricted-(imports|globals)$/));
    });
  });

  describe.each([
    ["model imports another model file", MODEL, 'import { x } from "./CardProgress";'],
    ["viewmodel imports the model", VIEWMODEL, 'import { x } from "../model/CardProgress";'],
    ["view imports its ViewModel", VIEW, 'import { x } from "../viewmodel/useExampleViewModel";'],
    ["view imports shared UI", VIEW, 'import { Hebrew } from "@/shared/components/Hebrew";'],
    [
      "infra imports a Model interface",
      INFRA,
      'import { x } from "@/features/progress/model/ProgressRepository";',
    ],
    [
      "content imports a Model type",
      CONTENT,
      'import { x } from "@/features/progress/model/CardProgress";',
    ],
  ])("allows: %s", (_name, filePath, code) => {
    it("reports nothing", async () => {
      expect(await boundaryViolations(filePath, code)).toEqual([]);
    });
  });
});
