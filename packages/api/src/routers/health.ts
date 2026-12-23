import { createRouter, publicProcedure } from "#src/trpc"

const healthRouter = createRouter({
  check: publicProcedure.query(() => ({
    status: "ok" as const,
    timestamp: new Date(),
  })),
})

export { healthRouter }
