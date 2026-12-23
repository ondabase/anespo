import type { ReactNode } from "react"
import type { AppRouter } from "@anespo/api/root"

import superjson from "superjson"
import Constants from "expo-constants"

import { useState } from "react"

import { createTRPCContext } from "@trpc/tanstack-react-query"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createTRPCClient, httpBatchLink, routerType } from "@trpc/client"

import { env } from "./env"

const { TRPCProvider, useTRPC } = createTRPCContext({
  router: routerType<AppRouter>(),
})

// Sent with every request so the server can tell which app build is calling.
const APP_VERSION = Constants.expoConfig?.version ?? "unknown"

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  })
}

function makeTRPCClient() {
  return createTRPCClient({
    router: routerType<AppRouter>(),
    links: [
      httpBatchLink({
        url: `${env.EXPO_PUBLIC_API_URL}/api/trpc`,
        transformer: superjson,
        async headers() {
          return {
            "x-app-version": APP_VERSION,
          }
        },
        async fetch(url, options) {
          // React Native types fetch without URL support.
          return fetch(url instanceof URL ? url.href : url, {
            ...options,
            credentials: "omit",
          })
        },
      }),
    ],
  })
}

function ApiProvider({ children }: { children: ReactNode }) {
  const [trpcClient] = useState(makeTRPCClient)
  const [queryClient] = useState(makeQueryClient)
  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {children}
      </TRPCProvider>
    </QueryClientProvider>
  )
}

export { ApiProvider, useTRPC }
