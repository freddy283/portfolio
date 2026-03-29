import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Ravi Teja Pusarla | Senior Python Engineer & AI Architect",
  description:
    "Senior Python Engineer with 7+ years building intelligent data platforms, AI automation pipelines, and enterprise dashboards.",
  keywords: [
    "Python Engineer",
    "Data Platform",
    "AI Automation",
    "Elasticsearch",
    "Databricks",
    "Kubernetes",
    "FastAPI",
  ],
  openGraph: {
    title: "Ravi Teja Pusarla | Senior Python Engineer",
    description:
      "7+ years building intelligent data platforms, AI automation pipelines, and enterprise dashboards.",
  },
}

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased noise-bg`}
      >
        {children}
      </body>
    </html>
  )
}
