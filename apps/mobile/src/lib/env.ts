import * as z from "zod"

const schema = z.object({
  EXPO_PUBLIC_API_URL: z.url({ protocol: /^https?$/ }),
})

const parsed = schema.safeParse({
  // This should be the only file loading env variables.
  // eslint-disable-next-line node/no-process-env
  EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
})

if (!parsed.success) {
  console.error(
    `❌ MOBILE - Invalid Environment Variables ❌`,
    JSON.stringify(parsed.error.issues, null, 2),
  )
  throw new Error("MOBILE - Invalid Environment Variables")
}

const env = parsed.data

export { env }
