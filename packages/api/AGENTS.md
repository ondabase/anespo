# @anespo/api

The tRPC v11 backend: context, procedures, and routers. `apps/web` serves it at `/api/trpc`; `apps/mobile` calls it.

## Structure

- `src/context.ts`: `createTRPCContext`, which builds the per-request `ctx`.
- `src/trpc.ts`: tRPC init and the router, procedure, and caller builders. Internal to this package.
- `src/routers/`: one file per domain, each registered in `src/root.ts`, which exports `appRouter`, `createCaller` (for server-side calls), and the `AppRouter`, `RouterInputs`, and `RouterOutputs` types.

## Rules

- No `index.ts` barrels. List each public file by name in `exports` in `package.json` (e.g. `@anespo/api/root`); anything not listed stays private.
- Import within the package with `./file` or `#src/path/file`, never `../`.
- This package is server code. Client code may only `import type` from it. `server-only` in `src/trpc.ts` and `src/context.ts` fails the build otherwise, and ESLint blocks it in `apps/mobile`. Any new file with server code that doesn't import one of them at runtime needs its own `import "server-only"`.
- Code that both clients and the server need at runtime (e.g. validation schemas) belongs in a separate package under `packages/`, not here.
- There is no build step: consumers read the TypeScript source, so `apps/mobile` also typechecks these files. Don't use tsconfig `paths`; they don't resolve in consumers. Pass env values in through `createTRPCContext` instead of reading `process.env` here.
- `superjson` must stay configured on both the server and every client link.
- tRPC, `superjson`, and `zod` versions live in the `catalog` in the root `pnpm-workspace.yaml`. Released mobile builds keep calling the API, so avoid breaking changes to existing procedures.
