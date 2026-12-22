"use client"

import "@/styles/global.css"

type GlobalErrorProps = {
  error: unknown
  retry: () => void
}

// Replaces the root layout when it fails, so it renders its own html and body.
export default function GlobalError({ retry }: GlobalErrorProps) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
          <title>Something went wrong | Anespo</title>
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <button
            type="button"
            onClick={() => retry()}
            className="cursor-pointer underline underline-offset-4"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  )
}
