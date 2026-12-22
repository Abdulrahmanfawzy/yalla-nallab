import type { ReactNode } from "react"
import { DashboardShell } from "@/features/dashboard/components/shell/dashboard-shell"
// import { ownerUser } from "@/features/dashboard/mocks/owner"
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { OwnerSidebar } from "./components/owner-sidebar";
import { Header } from "@/components/layout/header";
import { ownerUser } from "@/features/dashboard/mocks/owner";


 export default async function OwnerDashboardLayout({
  children,
}: {
  children: ReactNode
}) {

  const session= await auth();
  if(!session?.user){
    redirect("/login");
  }
  return (
    <div className="flex min-h-dvh bg-background text-ink">
      <OwnerSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header role="owner" user={ownerUser} showBreadcrumb />
        <main className="flex flex-1 flex-col">{children}</main>
      </div>
    </div>
  )
}