import Image from "next/image"
import { LogOut } from "lucide-react"
import { logoutOwnerAction } from "@/features/auth/actions/logout.actions";
import logo from "@/assets/symbol-dark 1.svg"

import type { DashboardRole } from "../../types"
import { SidebarNav } from "./sidebar-nav"

export function Sidebar({ role }: { role: DashboardRole }) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-61.75 shrink-0 flex-col gap-10 overflow-y-auto border-e border-line-strong bg-surface-3 py-6 ps-8 pe-2 lg:flex">
      <div className="flex justify-center px-2">
        <Image
          src={logo}
          alt="يلا نلعب"
         
          className="size-21.5 object-contain"
        />
      </div>

      <SidebarNav role={role} />

      <button
        type="button"
        className="flex items-center gap-2 rounded-lg px-2 py-2 text-base text-danger transition-opacity hover:opacity-80"
        onClick={logoutOwnerAction}
      >
        <LogOut className="size-4.5 shrink-0" aria-hidden />
        تسجيل الخروج
      </button>
    </aside>
  )
}
