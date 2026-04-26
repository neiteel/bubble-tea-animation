import type { Metadata } from "next"

import { Noto_Sans } from "next/font/google"

import "./globals.css"

const notoSans = Noto_Sans({
  variable: "--font-noto",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Next Starter",
  description: "Next Starter",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${notoSans.variable} antialiased`}>
      <body className="bg-black">{children}</body>
    </html>
  )
}
