"use client"

type ErrorPageProps = {
  error: unknown
  retry: () => void
}

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <button
        type="button"
        onClick={() => retry()}
        className="cursor-pointer underline underline-offset-4"
      >
        Try again
      </button>
    </main>
  )
}
