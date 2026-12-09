// MVVM layer boundaries (docs/spec/aleflab-spec.md section 3, AGENTS.md section 3).
// Allowed direction: View -> ViewModel -> Model; infra implements Model interfaces.
//
// ESLint replaces (does not merge) the options of a rule when two config blocks
// match the same file, so every file below belongs to exactly ONE block.

const REACT_AND_NEXT = [
  "react",
  "react-dom",
  "react/*",
  "react-dom/*",
  "next",
  "next/*",
  "next-themes",
];
const VIEW_LAYER = ["**/view", "**/view/**"];
const VIEWMODEL_LAYER = ["**/viewmodel", "**/viewmodel/**"];
const INFRA_LAYER = ["**/infra", "**/infra/**"];
const FEATURES = ["@/features/**"];
const SHARED_UI = ["@/shared/ui/**", "@/shared/components/**"];

const BROWSER_GLOBALS = ["window", "document", "navigator", "location"];
const STORAGE_GLOBALS = ["localStorage", "sessionStorage"];

const restrictedImports = (group, message) => ({
  "no-restricted-imports": ["error", { patterns: [{ group, message }] }],
});

const restrictedGlobals = (names, message) => ({
  "no-restricted-globals": ["error", ...names.map((name) => ({ name, message }))],
});

const CODE_FILES = "*.{ts,tsx}";

/** @type {import("eslint").Linter.Config[]} */
export const boundaries = [
  {
    name: "aleflab/model",
    files: [`src/features/*/model/**/${CODE_FILES}`],
    rules: {
      ...restrictedImports(
        [...REACT_AND_NEXT, ...VIEWMODEL_LAYER, ...VIEW_LAYER, ...INFRA_LAYER, ...SHARED_UI],
        "Model is pure TypeScript: no React, Next, UI, ViewModel, View or infra imports.",
      ),
      ...restrictedGlobals(
        [...BROWSER_GLOBALS, ...STORAGE_GLOBALS],
        "Model must not touch browser APIs; receive them through an injected interface.",
      ),
    },
  },
  {
    name: "aleflab/viewmodel",
    files: [`src/features/*/viewmodel/**/${CODE_FILES}`],
    rules: {
      ...restrictedImports(
        [...VIEW_LAYER, ...INFRA_LAYER, ...SHARED_UI],
        "ViewModel must not import the View, infra or UI components; receive repositories by injection.",
      ),
      ...restrictedGlobals(
        STORAGE_GLOBALS,
        "ViewModel must not use storage directly; use the injected repository.",
      ),
    },
  },
  {
    name: "aleflab/view",
    files: [`src/features/*/view/**/${CODE_FILES}`],
    rules: {
      ...restrictedImports(INFRA_LAYER, "View must not import infra; go through the ViewModel."),
      ...restrictedGlobals(
        STORAGE_GLOBALS,
        "View must not use storage directly; go through the ViewModel.",
      ),
    },
  },
  {
    name: "aleflab/shared-presentation",
    files: [`src/shared/{ui,components,lib,hooks}/**/${CODE_FILES}`],
    rules: restrictedImports(
      [...FEATURES, ...INFRA_LAYER],
      "Shared code must not depend on features or infra.",
    ),
  },
  {
    name: "aleflab/shared-infra",
    files: [`src/shared/infra/**/${CODE_FILES}`],
    rules: {
      ...restrictedImports(
        [...REACT_AND_NEXT, ...VIEWMODEL_LAYER, ...VIEW_LAYER, ...SHARED_UI],
        "Infra only implements Model interfaces; it must not know React, Next or the UI.",
      ),
      ...restrictedGlobals(
        BROWSER_GLOBALS,
        "Infra receives browser APIs (such as Storage) through its constructor.",
      ),
    },
  },
  {
    name: "aleflab/content",
    files: [`src/content/**/${CODE_FILES}`],
    rules: restrictedImports(
      [...REACT_AND_NEXT, ...VIEWMODEL_LAYER, ...VIEW_LAYER, ...INFRA_LAYER, ...SHARED_UI],
      "Content is static typed data.",
    ),
  },
];
