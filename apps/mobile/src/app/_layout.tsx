import "@/styles/global.css"

import { Stack } from "expo-router"
import { ApiProvider } from "@/lib/trpc"

export default function RootLayout() {
  return (
    <ApiProvider>
      <Stack />
    </ApiProvider>
  )
}
