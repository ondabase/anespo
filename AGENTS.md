# Anespo

## Structure

pnpm monorepo. Workspace packages are declared in `pnpm-workspace.yaml`.

- `apps/mobile/` (`@anespo/mobile`): Expo / React Native app.
- `apps/web/` (`@anespo/web`): Next.js app for the web app and backend.
- `packages/api/` (`@anespo/api`): tRPC routers, served by the web app. Server code: clients may only `import type` from it.
- `tools/eslint/` (`@anespo/eslint`): shared ESLint config (`@anespo/eslint/base`, built on `@antfu/eslint-config`). Every package's `eslint.config.mjs` extends it.
- Root `eslint.config.mjs` and `tsconfig.json` cover only root files and `tools/`; `apps/` and `packages/` are excluded because each package has its own configs.

## Rules

- Use **pnpm only**. Never use npm, yarn, bun, or `npx`; use `pnpm exec` / `pnpm dlx` instead.
- Run `pnpm install` from the repo root. There is one lockfile (`pnpm-lock.yaml`) and one `pnpm-workspace.yaml`, both at the root. Never create them inside an app.
- Target a single package with `pnpm --filter <name> <command>`. For Expo apps, add dependencies with `pnpm --filter @anespo/mobile exec expo install <pkg>`, never `pnpm add`. Exception: `expo install` can't write `catalog:` or `workspace:*` versions, so edit `package.json` for those and run `pnpm install`.
- App- and package-specific instructions live in that folder's `AGENTS.md`; read it before working there.
- Run `pnpm check` (typecheck + lint) before declaring a task done. It also regenerates Expo Router types in `apps/mobile/.expo/types/`.
- Per-app shortcuts: `pnpm check:mobile`, `pnpm typecheck:mobile`, `pnpm lint:mobile` (same for `:web` and `:api`).

## Git

- Run read-only git commands (`status`, `diff`, `log`, `show`) freely.
- Never run git commands that modify the working tree, index, history, or remote (`add`, `commit`, `push`, `reset`, `stash`, etc) unless the user explicitly asks.
- Always leave code changes available for the user to review before performing any Git write operations.
