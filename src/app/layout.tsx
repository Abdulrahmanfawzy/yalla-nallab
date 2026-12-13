import type { ReactNode } from "react"
import { Vazirmatn } from "next/font/google";

import { Toaster } from "@/components/ui/sonner"

import "./globals.css"

const vazirmatn = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazirmatn", display: "swap" });

export default function RootLayout({ children }: { children: ReactNode }) {
  
  return (
    <html lang="ar" dir="rtl" className={vazirmatn.variable}>
      <body>{children}<Toaster /></body>
    </html>
  )
}
