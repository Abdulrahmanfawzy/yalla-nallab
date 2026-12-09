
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
      <div className="flex h-[104px] shrink-0 items-center justify-center">
        <Image
          src={logo}
          alt="يلا نلعب"
          priority
          className="h-14 w-auto object-contain"
        />
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto px-4 pb-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1 border-t border-line pt-4 first:border-t-0 first:pt-0">
            <p className="px-3 pb-1 text-label-sm text-ink-muted">{group.label}</p>
            {group.items.map(({ label, href, icon: Icon }) => {
              const active = href !== "#" && pathname.startsWith(href)
              return (
                <Link
                  key={label}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex h-10 items-center gap-3 rounded-xl ps-3 pe-3 text-sm text-ink transition-colors hover:bg-surface-3",
                    active &&
                      "bg-surface-4 text-ink-strong after:absolute after:inset-y-2 after:end-0 after:w-[3px] after:rounded-full after:bg-lime"
                  )}
                >
                  <Icon className={cn("size-5 shrink-0", active && "text-lime")} />
                  <span className="truncate">{label}</span>
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-4">
        <button
          type="button"
          className="flex h-10 w-full items-center gap-3 rounded-xl ps-3 pe-3 text-sm text-danger transition-colors hover:bg-danger/10"
        >
          <LogOut className="size-5" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  )
}
