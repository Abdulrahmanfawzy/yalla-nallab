import type { ReactNode } from "react"
import SuperAdminBackground from "@/features/auth/components/super-admin-background"

export default function SuperAdminAuthLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <main className="min-h-screen bg-background p-3">
      <div className="relative min-h-[calc(100vh-24px)] overflow-hidden">
        <SuperAdminBackground />

        <div className="relative z-10 grid min-h-[calc(100vh-24px)] lg:grid-cols-[57%_43%]">
          <div className="flex items-center justify-center px-6 py-10">
            {children}
          </div>
        </div>
      </div>
    </main>
  )
}