"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  CalendarCheck,
  Headset,
  LayoutGrid,
  LogOut,
  MapPin,
  MessageSquareWarning,
  Settings,
  ShieldCheck,
  Tag,
  Trophy,
  Users,
  Volleyball,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"

type NavItem = { label: string; href: string; icon: LucideIcon }
type NavGroup = { title: string; items: NavItem[] }

const groups: NavGroup[] = [
  {
    title: "القائمة الرئيسية",
    items: [
      { label: "لوحة التحكم", href: "#", icon: LayoutGrid },
      { label: "إدارة المستخدمين", href: "#", icon: Users },
      { label: "إدارة الملاعب", href: "/venue", icon: MapPin },
      { label: "إدارة الحجوزات", href: "#", icon: CalendarCheck },
      { label: "إدارة الرياضات", href: "#", icon: Volleyball },
      { label: "إدارة المباريات و الفرق", href: "#", icon: Trophy },
    ],
  },
  {
    title: "الإدارة المالية",
    items: [
      { label: "المدفوعات و المعاملات", href: "#", icon: Wallet },
      { label: "طلبات الاسترداد و التأمين", href: "#", icon: ShieldCheck },
    ],
  },
  {
    title: "إدارة المحتوى و التفاعل",
    items: [
      { label: "التقييمات و البلاغات", href: "#", icon: MessageSquareWarning },
      { label: "العروض و الخصومات", href: "#", icon: Tag },
    ],
  },
  {
    title: "التقارير و النظام",
    items: [
      { label: "التقارير و الإحصائيات", href: "#", icon: BarChart3 },
      { label: "الدعم و الشكاوي", href: "#", icon: Headset },
      { label: "الإعدادات", href: "#", icon: Settings },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="thin-scroll sticky top-0 flex h-screen w-[247px] shrink-0 flex-col gap-10 overflow-y-auto border-e border-line-strong bg-surface-3 px-8 py-6">
      <div className="flex justify-center px-2 py-2">
        <Image
          src="/logo.png"
          alt="يلا نلعب"
          width={100}
          height={70}
          priority
          className="h-auto w-24"
        />
      </div>

      <nav className="flex flex-col gap-6">
        {groups.map((group) => (
          <div
            key={group.title}
            className="flex flex-col gap-4 border-b-[0.5px] border-line-strong pb-6"
          >
            <p className="text-label-sm text-muted-foreground">
              {group.title}
            </p>

            <div className="flex flex-col gap-3">
              {group.items.map((item) => {
                const active =
                  item.href !== "#" && pathname.startsWith(item.href)
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "flex h-[37px] items-center gap-2 rounded-lg px-2 text-base text-ink transition-colors hover:bg-surface-4/50",
                      active &&
                        "border-s-2 border-s-[#D4EBAA] bg-surface-4"
                    )}
                  >
                    <item.icon className="size-[18px] shrink-0" />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <button
        type="button"
        className="flex items-center gap-2 px-2 text-base text-danger transition-opacity hover:opacity-80"
      >
        <LogOut className="size-[18px] shrink-0" />
        تسجيل الخروج
      </button>
    </aside>
  )
}