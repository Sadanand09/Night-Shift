import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Design values live in app/globals.css only. Everything else uses token names.
const RAW_VALUES = [
  ["#[0-9a-fA-F]{3,8}\\b", "a raw hex color"],
  ["\\b(rgb|rgba|hsl|hsla|oklch)\\(", "a raw color"],
  ["\\b[0-9.]+(px|rem)\\b", "a raw size"],
  ["-\\[[^\\]]*\\](?!:)", "a Tailwind arbitrary value"],
  ["Fraunces,|Inter,|JetBrains Mono,", "a raw font name"],
].flatMap(([pattern, what]) =>
  [`Literal[value=/${pattern}/]`, `TemplateElement[value.raw=/${pattern}/]`].map(
    (selector) => ({
      selector,
      message: `This is ${what}. Use a token from app/globals.css, or add one there.`,
    }),
  ),
);

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
    rules: { "no-restricted-syntax": ["error", ...RAW_VALUES] },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
