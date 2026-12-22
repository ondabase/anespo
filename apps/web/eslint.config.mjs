import { config } from "@anespo/eslint/base"

export default config({
  react: true,
  // @next/eslint-plugin-next: recommended + core-web-vitals
  nextjs: true,
  jsx: {
    a11y: true,
  },
  typescript: {
    tsconfigPath: "tsconfig.json",
  },
  ignores: [
    ".next/**",
    "out/**",
    "next-env.d.ts",
  ],
})
