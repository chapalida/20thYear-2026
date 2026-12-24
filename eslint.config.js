import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["playwright-report/", "test-results/"] },
  js.configs.recommended,
  { files: ["js/**/*.js"], languageOptions: { globals: globals.browser } },
  {
    files: ["tests/**/*.js", "*.config.js"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
];
