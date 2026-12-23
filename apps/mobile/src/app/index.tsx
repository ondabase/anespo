import { View } from "react-native"

import { Text } from "@/components/ui/text"
import { ApiStatus } from "@/components/api-status"

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-lg font-bold font-sans">
        Welcome to Anespo.
      </Text>
      <View className="mt-3">
        <ApiStatus />
      </View>
    </View>
  )
}
