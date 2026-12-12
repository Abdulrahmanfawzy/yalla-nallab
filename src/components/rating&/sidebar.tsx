<<<<<<< HEAD
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
=======
import Link from "next/link"
>>>>>>> b40a752f314c671bd7250d2b2db6d457c3dba0b7
import {
  LayoutGrid, Users, MapPin, CalendarCheck, Trophy, Swords,
  Wallet, ShieldCheck, MessageSquareHeart, Tag,
  BarChart3, Headset, Settings, LogOut,
} from "lucide-react"

const groups = [
  {
    title: "القائمة الرئيسية",
    items: [
      { label: "لوحة التحكم", href: "/", icon: LayoutGrid },
      { label: "إدارة المستخدمين", href: "/users", icon: Users },
      { label: "إدارة الملاعب", href: "/courts", icon: MapPin },
      { label: "إدارة الحجوزات", href: "/bookings", icon: CalendarCheck },
      { label: "إدارة الرياضات", href: "/sports", icon: Trophy },
      { label: "إدارة المباريات و الفرق", href: "/matches", icon: Swords },
    ],
  },
  {
    title: "الإدارة المالية",
    items: [
      { label: "المدفوعات و المعاملات", href: "/payments", icon: Wallet },
      { label: "طلبات الاسترداد", href: "/refunds", icon: ShieldCheck },
    ],
  },
  {
    title: "إدارة المحتوى و التفاعل",
    items: [
<<<<<<< HEAD
      { label: "التقييمات و البلاغات", href: "/ratings", icon: MessageSquareHeart },
=======
      { label: "التقييمات و البلاغات", href: "/ratings", icon: MessageSquareHeart, active: true },
>>>>>>> b40a752f314c671bd7250d2b2db6d457c3dba0b7
      { label: "العروض و الخصومات", href: "/offers", icon: Tag },
    ],
  },
  {
    title: "التقارير و النظام",
    items: [
      { label: "التقارير والإحصائيات", href: "/reports", icon: BarChart3 },
      { label: "الدعم والشكاوى", href: "/support", icon: Headset },
      { label: "الإعدادات", href: "/settings", icon: Settings },
    ],
  },
]

export function Sidebar() {
<<<<<<< HEAD
  const pathname = usePathname()

=======
>>>>>>> b40a752f314c671bd7250d2b2db6d457c3dba0b7
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-s border-line bg-surface-2 p-4 lg:flex">
      <div className="mb-6 flex justify-center py-2 text-2xl font-bold text-brand-bright">
        يلا نلعب {/* replace with <Image src="/logo.svg" … /> */}
      </div>

      <nav className="flex flex-1 flex-col gap-5">
        {groups.map((g) => (
          <div key={g.title} className="border-t border-line pt-4 first:border-0 first:pt-0">
            <p className="mb-2 px-2 text-xs text-ink-soft">{g.title}</p>
            <ul className="flex flex-col gap-1">
<<<<<<< HEAD
              {g.items.map(({ label, href, icon: Icon }) => {
                // "/" must match exactly, otherwise it would match every route
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href)
=======
              {g.items.map(({ label, href, icon: Icon, ...rest }) => {
                const active = "active" in rest && rest.active
>>>>>>> b40a752f314c671bd7250d2b2db6d457c3dba0b7
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                        active
                          ? "bg-surface-4 text-ink ring-1 ring-brand/50"
                          : "text-ink-soft hover:bg-surface-3 hover:text-ink"
                      }`}
                    >
                      <Icon className="size-4" />
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <button className="mt-4 flex items-center gap-3 border-t border-line px-3 pt-4 text-sm text-red-400 hover:text-red-300">
        <LogOut className="size-4" /> تسجيل الخروج
      </button>
    </aside>
  )
}