import { View } from "react-native"
import { useQuery } from "@tanstack/react-query"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"

import { useTRPC } from "@/lib/trpc"

function ApiStatus() {
  const trpc = useTRPC()

  const { data, error, isFetching, refetch } = useQuery(
    trpc.health.check.queryOptions(),
  )
  return (
    <View className="items-center gap-3">
      {data ? (
        <Text>
          {`API ${data.status} at ${data.timestamp.toLocaleTimeString()}`}
        </Text>
      ) : null}
      {error ? (
        <Text className="text-center text-red-600">
          {`API error: ${error.message}`}
        </Text>
      ) : null}
      {!data && !error
        ? <Text>Checking API...</Text>
        : null
      }
      <Button
        disabled={isFetching}
        onPress={() => void refetch()}
      >
        <Text>Check API</Text>
      </Button>
    </View>
  )
}

export { ApiStatus }
