import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import importX from "eslint-plugin-import-x";
import { boundaries } from "./eslint/boundaries.mjs";

const SOURCE_FILES = ["src/**/*.{ts,tsx}"];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    name: "aleflab/type-aware",
    files: SOURCE_FILES,
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": [
        "error",
        { "ts-expect-error": "allow-with-description", "ts-ignore": true },
      ],
    },
  },
  {
    name: "aleflab/quality",
    files: SOURCE_FILES,
    plugins: { "import-x": importX },
    // Resolves the "@/*" alias from tsconfig.json so cycles through aliases are detected too.
    settings: {
      "import-x/parsers": { "@typescript-eslint/parser": [".ts", ".tsx", ".mts"] },
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    rules: {
      "no-console": "error",
      "no-empty": "error",
      "import-x/no-cycle": "error",
      // Size and complexity are signals, not laws (engineering-standards section 1): warnings only.
      complexity: ["warn", 10],
      "max-depth": ["warn", 3],
      "max-params": ["warn", 3],
      "max-lines": ["warn", { max: 250, skipBlankLines: true, skipComments: true }],
      "max-lines-per-function": ["warn", { max: 30, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    // React components return JSX and are allowed to be longer than plain functions.
    name: "aleflab/components-size",
    files: ["src/**/*.tsx"],
    rules: {
      "max-lines-per-function": ["warn", { max: 150, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    // Test suites are one big describe(); keep size limits for production code only.
    name: "aleflab/tests",
    files: ["src/**/*.test.{ts,tsx}"],
    rules: { "max-lines-per-function": "off", "max-lines": "off" },
  },
  ...boundaries,
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "coverage/**", "next-env.d.ts"]),
]);

export default eslintConfig;
