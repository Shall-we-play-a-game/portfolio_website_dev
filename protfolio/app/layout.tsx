import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ibrahim Khan - Full Stack & AI Developer",
  description: "Building high-performance web apps with MERN, Next.js, and AI-driven solutions.",
  generator: "v0.app",
  keywords: ["Ibrahim Khan", "Full Stack Developer", "MERN Stack", "Next.js", "AI Developer", "Web Development"],
  authors: [{ name: "Ibrahim Khan" }],
  creator: "Ibrahim Khan",
  openGraph: {
    title: "Ibrahim Khan - Full Stack & AI Developer",
    description: "Building high-performance web apps with MERN, Next.js, and AI-driven solutions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibrahim Khan - Full Stack & AI Developer",
    description: "Building high-performance web apps with MERN, Next.js, and AI-driven solutions.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>{children}</body>
    </html>
  )
}
