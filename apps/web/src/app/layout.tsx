import type { Metadata } from "next"

import { cn } from "cn"
import { Inter } from "next/font/google"

import "@/styles/global.css"

const fontInterSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  title: {
    default: "Anespo",
    template: "%s | Anespo",
  },
  description: "Anespo web app",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon-16x16.png",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="antialiased"
      suppressHydrationWarning
    >
      <body className={cn(
        "bg-white text-neutral-900 text-base font-sans",
        fontInterSans.variable,
      )}
      >
        {children}
      </body>
    </html>
  )
}
