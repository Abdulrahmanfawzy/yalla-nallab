"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { navByRole } from "../../config/nav"
import type { DashboardRole } from "../../types"

export function SidebarNav({ role }: { role: DashboardRole }) {
  const pathname = usePathname()
  const nav = navByRole[role]

  return (
    <nav aria-label="القائمة الجانبية" className="flex flex-col gap-10">
      {nav.map((group, index) => (
        <div
          key={group.title ?? index}
          className="flex flex-col gap-4 border-b border-line-strong pb-6"
        >
          {group.title && (
            <p className="text-sm text-ink-soft">{group.title}</p>
          )}

          <ul className="flex flex-col gap-2">
            {group.items.map(({ label, href, icon: Icon }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`)

              return (
                <li key={href}>
                
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center gap-2 rounded-lg border-s-2 border-transparent px-2 py-2 text-base text-ink transition-colors hover:bg-surface-4/60 aria-[current=page]:border-lime-soft aria-[current=page]:bg-surface-4"
                  >
                    <Icon className="size-4.5 shrink-0" aria-hidden />
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
