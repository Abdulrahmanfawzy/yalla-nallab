"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut } from "lucide-react"

import logo from "@/assets/images/logo.png"
import { NAV_GROUPS } from "@/constants/navigation"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 flex h-screen w-[247px] shrink-0 flex-col border-e border-line bg-surface-2">
      <div className="flex h-[80px] shrink-0 items-center justify-center">
        <Image
          src={logo}
          alt="يلا نلعب"
          priority
          className="h-14 w-auto object-contain"
        />
      </div>

      <nav className="flex-1 overflow-hidden ps-8 pe-6 pb-2">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-0.5 border-t border-line pt-2 first:border-t-0 first:pt-0">
            <p className="px-3 pb-1 text-label-sm text-ink-muted">{group.label}</p>
            {group.items.map(({ label, href, icon: Icon }) => {
              const active = href !== "#" && pathname.startsWith(href)
              return (
           

                <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-[37px] w-full items-center gap-2.5 rounded-[12px] border-s-[3px] border-transparent px-2 text-sm text-ink transition-colors hover:bg-surface-3",
                  active && "border-[#D4EBAA] bg-[#35443D] text-ink-strong"
                )}
              >
                <Icon className="size-5 shrink-0" />
                <span className="truncate">{label}</span>
              </Link>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        <button
          type="button"
          className="flex h-9 w-full items-center gap-3 rounded-xl ps-3 pe-3 text-sm text-danger transition-colors hover:bg-danger/10"
        >
          <LogOut className="size-5" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  )
}