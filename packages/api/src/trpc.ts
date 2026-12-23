import "server-only"

import type { Context } from "./context"

import superjson from "superjson"

import { initTRPC } from "@trpc/server"

const t = initTRPC.context<Context>().create({
  transformer: superjson,
})

const createRouter = t.router
const publicProcedure = t.procedure
const createCallerFactory = t.createCallerFactory

export {
  createCallerFactory,
  createRouter,
  publicProcedure,
}
