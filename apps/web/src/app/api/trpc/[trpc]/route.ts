import { appRouter } from "@anespo/api/root"
import { createTRPCContext } from "@anespo/api/context"
import { fetchRequestHandler } from "@trpc/server/adapters/fetch"

async function handler(req: Request) {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createTRPCContext({ headers: req.headers }),
    onError: ({ path, error }) => {
      if (error.code === "INTERNAL_SERVER_ERROR") {
        console.error(`tRPC error on "${path ?? "<no path>"}":`, error)
      }
    },
  })
}

export { handler as GET, handler as POST }
