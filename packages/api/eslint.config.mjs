import { config } from "@anespo/eslint/base"

export default config({
  typescript: {
    tsconfigPath: "tsconfig.json",
  },
}, {
  files: ["src/**/*.ts"],
  rules: {
    "ts/no-restricted-imports": ["error", {
      patterns: [{
        regex: "(^|/)\\.\\.(/|$)",
        message: "Use `#src/*` instead of parent-relative imports.",
      }],
    }],
  },
})
