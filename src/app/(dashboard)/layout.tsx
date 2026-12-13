import type { ReactNode } from "react"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header title="إدارة الحجوزات" breadcrumb="إدارة الحجوزات" />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
