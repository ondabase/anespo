import "server-only"

import type { Context } from "./context"

import * as z from "zod"
import superjson from "superjson"

import { env } from "./env"
import { initTRPC } from "@trpc/server"

const isProduction = env.NODE_ENV === "production"

const t = initTRPC.context<Context>().create({
  isDev: !isProduction,
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      message: isProduction && error.code === "INTERNAL_SERVER_ERROR"
        ? "Internal server error"
        : shape.message,
      data: {
        ...shape.data,
        zodError: error.code === "BAD_REQUEST" && error.cause instanceof z.ZodError
          ? z.flattenError(error.cause)
          : null,
      },
    }
  },
})

const createRouter = t.router
const publicProcedure = t.procedure
const createCallerFactory = t.createCallerFactory

export {
  createCallerFactory,
  createRouter,
  publicProcedure,
}
