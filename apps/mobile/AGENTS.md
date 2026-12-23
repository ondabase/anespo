This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

This app is part of a pnpm monorepo (see the root `AGENTS.md`). Use pnpm only — never `npx`, npm, yarn, or bun. Run these from `apps/mobile/`, or from the repo root with `pnpm --filter @anespo/mobile <script>` (`exec expo ...` for Expo CLI commands):

```bash
pnpm expo install <package>  # ALWAYS use instead of `pnpm add` — resolves SDK-compatible versions
pnpm expo start              # start the dev server
pnpm ios / pnpm android      # build and run a development build locally
pnpm web                     # start the dev server for web
pnpm lint                    # lint (ESLint: shared antfu config + Expo rules)
pnpm lint:fix                # auto-fix lint/format issues
pnpm typecheck               # generate Expo Router types, then tsc --noEmit
pnpm check                   # typecheck + lint
pnpm dlx expo-doctor         # diagnose dependency and config issues
pnpm expo install --fix      # fix incompatible package versions
```

Run `pnpm check` before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Styling

- Style with **NativeWind v5** (Tailwind CSS v4) `className` props. Docs: https://www.nativewind.dev/v5/llms-full.txt — v5 differs from v4; don't rely on memory.
- Theme and tokens live in `src/styles/global.css` (`@theme`), not a `tailwind.config.js`. It is imported once in `src/app/_layout.tsx`.
- Keep the split Tailwind imports in `global.css`; a single `@import "tailwindcss"` lets React Native Web defaults override utilities.
- Inter is embedded at build time by the `expo-font` plugin in `app.json`. Android and iOS have separate font lists; keep them in sync. Font changes need a new native build, and Expo Go doesn't include these fonts.
- Text color doesn't cascade from `View` to `Text`; put text classes on the `Text` itself.
- `nativewind` and `react-native-css` are pinned to an exact RC pair, and `lightningcss` is pinned to 1.30.1 in the root `pnpm-workspace.yaml` overrides (newer versions fail to deserialize `global.css`). Upgrade them together and re-verify with `pnpm expo start --clear`.
- `nativewind-env.d.ts` is generated; don't edit it.

## Calling the backend

- Use `useTRPC()` from `src/lib/trpc.tsx` with TanStack Query: `const trpc = useTRPC()`, then `useQuery(trpc.health.check.queryOptions())`. `ApiProvider` in the root layout provides both clients.
- Only `import type` from `@anespo/api`; it is server code.
- The API URL comes from `EXPO_PUBLIC_API_URL` (see Environment variables). For local development, run `pnpm --filter @anespo/web dev` too.
- The API sends no CORS headers, so calls from `pnpm web` are blocked by the browser.

## Environment variables

- Copy `.env.example` to `.env` in `apps/mobile/` and fill it in. `.env` is gitignored; list every new variable in `.env.example`.
- `src/lib/env.ts` is the only file that reads `process.env`. It validates with Zod and throws on launch if a value is missing or invalid. Everything else imports `env` from it.
- Write `process.env.EXPO_PUBLIC_NAME` out in full there. Expo inlines only that form, not destructuring or brackets.
- `EXPO_PUBLIC_` values are compiled into the app and readable by anyone. Never put secrets in them.
- Restart Metro after changing `.env`.
- Exports and builds succeed even when a variable is missing; the app then crashes on launch. Since `.env` is gitignored, set the variables in EAS for cloud builds.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `pnpm dlx eas-cli@latest <command>`; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `pnpm expo run:ios|android` locally, or `pnpm dlx eas-cli@latest build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
