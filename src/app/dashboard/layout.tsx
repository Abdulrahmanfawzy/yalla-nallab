import type { ReactNode } from "react"

import { Sidebar } from "@/components/layout/sidebar"

// الـ Sidebar أول عنصر: في RTL بيظهر على اليمين لوحده
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
