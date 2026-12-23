import pino from "pino"
import pretty from "pino-pretty"

import { env } from "./env"
import { getRequestContext } from "./request-context"

const isDev = env.NODE_ENV === "development"
const level = env.LOG_LEVEL ?? (isDev ? "debug" : "info")

// Adds `requestId` to every line logged while a request is being handled.
function mixin(): object {
  return getRequestContext() ?? {}
}

const jsonOptions: pino.LoggerOptions = {
  level,
  mixin,
  timestamp: pino.stdTimeFunctions.isoTime,
  formatters: {
    level: label => ({ level: label }),
  },
}

const prettyOptions: pretty.PrettyOptions = {
  ignore: "pid,hostname",
  colorize: true,
  translateTime: "HH:MM:ss",
}

const logger = isDev
  ? pino({ level, mixin }, pretty(prettyOptions))
  : pino(jsonOptions)

export { logger }
