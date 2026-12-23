import type { inferRouterInputs, inferRouterOutputs } from "@trpc/server"

import { healthRouter } from "./routers/health"
import { createCallerFactory, createRouter } from "./trpc"

const appRouter = createRouter({
  health: healthRouter,
})

const createCaller = createCallerFactory(appRouter)

type AppRouter = typeof appRouter
type RouterInputs = inferRouterInputs<AppRouter>
type RouterOutputs = inferRouterOutputs<AppRouter>

export {
  appRouter,
  type AppRouter,
  createCaller,
  type RouterInputs,
  type RouterOutputs,
}
