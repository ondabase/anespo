<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Overview

This is the Next.js (App Router) app that serves both the Anespo web app and the backend.

## Commands

This app is part of a pnpm monorepo (see the root `AGENTS.md`). Run these from `apps/web/`, or from the repo root with `pnpm --filter @anespo/web <script>`:

```bash
pnpm dev        # start the dev server
pnpm build      # production build (does not lint)
pnpm start      # serve the production build
pnpm lint:fix   # auto-fix lint/format issues
pnpm check      # generate route types, typecheck, lint
```

Run `pnpm check` before declaring any task done.

## Conventions

- Routes live in `src/app/`; backend endpoints are Route Handlers (`src/app/api/**/route.ts`). Keep non-route code outside `src/app/`. Import with `@/*` (maps to `src/*`).
- The API is tRPC, served by `src/app/api/trpc/[trpc]/route.ts`. Routers live in `packages/api/`; add procedures there, not as new Route Handlers.
- Cache Components is enabled: cache explicitly with `use cache`, and don't export the `runtime` route segment config.
- Style with Tailwind CSS v4. Theme and tokens live in `src/styles/global.css` (`@theme`), not a `tailwind.config.js`.
- ESLint uses the shared config plus the Next.js (recommended and Core Web Vitals), React, and `jsx-a11y` rules. Don't add `eslint-config-next`; it overlaps with the shared config.
- Security headers are set in `next.config.ts`. There is no Content-Security-Policy yet.
- Env files go in `apps/web/`, not the repo root. Only `NEXT_PUBLIC_` variables reach the browser.
