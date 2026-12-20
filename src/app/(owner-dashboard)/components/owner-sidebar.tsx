"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut } from "lucide-react"

import logo from "@/assets/images/logo.png"
import { Button } from "@/components/ui/button"
import { ownerNav } from "@/features/dashboard/config/nav"

const items = ownerNav.flatMap((group) => group.items)

export function OwnerSidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 hidden h-dvh w-61.75 shrink-0 flex-col overflow-y-auto border-e border-line-strong bg-surface-3 px-6 py-7 lg:flex">
      <Image src={logo} alt="يلا نلعب" priority className="mx-auto h-24 w-auto object-contain" />

      <nav aria-label="القائمة الجانبية" className="mt-10">
        <ul className="flex flex-col gap-2">
          {items.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`)

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className="flex h-11 items-center gap-2.5 rounded-xl border-s-2 border-transparent px-3 text-base text-ink transition-colors hover:bg-surface-4/60 aria-[current=page]:border-lime aria-[current=page]:bg-surface-4"
                >
                  <Icon className="size-4.5 shrink-0" aria-hidden />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-24 border-t border-line-strong pt-8">
        <Button
          variant="ghost"
          className="h-11 w-full justify-start gap-2.5 px-3 text-base text-danger hover:bg-danger/10 hover:text-danger dark:hover:bg-danger/10"
        >
          <LogOut className="size-4.5" aria-hidden />
          تسجيل الخروج
        </Button>
      </div>
    </aside>
  )
}
