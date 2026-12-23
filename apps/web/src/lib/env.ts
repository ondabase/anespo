import { createEnv } from "@t3-oss/env-nextjs"

import { env as loggerEnv } from "@anespo/logger/env"

const env = createEnv({
  extends: [loggerEnv],
  server: {},
  client: {},
  experimental__runtimeEnv: {},
  emptyStringAsUndefined: true,
})

export { env }
