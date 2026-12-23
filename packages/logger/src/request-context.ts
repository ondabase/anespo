import { AsyncLocalStorage } from "node:async_hooks"

type RequestContext = {
  requestId: string
}

const storage = new AsyncLocalStorage<RequestContext>()

function runWithRequestContext<T>(context: RequestContext, fn: () => T): T {
  return storage.run(context, fn)
}

function getRequestContext(): RequestContext | undefined {
  return storage.getStore()
}

export {
  getRequestContext,
  type RequestContext,
  runWithRequestContext,
}
