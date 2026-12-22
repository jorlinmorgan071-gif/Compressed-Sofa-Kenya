import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Sandbox environment folders (not part of the storefront app):
    "skills/**",
    "tmp/**",
    "upload/**",
    "download/**",
    "scripts/**",
    ".data/**",
    "public/**",
  ]),
]);

export default eslintConfig;
