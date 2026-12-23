import "server-only"

type CreateContextOptions = {
  headers: Headers
}

type Context = {
  headers: Headers
}

function createTRPCContext(opts: CreateContextOptions): Context {
  return {
    headers: opts.headers,
  }
}

export { type Context, createTRPCContext }
