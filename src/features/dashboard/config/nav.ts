import {
  BadgePercent,
  CalendarCheck,
  ChartLine,
  Goal,
  Headset,
  LayoutGrid,
  MessageSquareWarning,
  Settings,
  ShieldCheck,
  Trophy,
  User,
  UserCheck,
  Volleyball,
  Wallet,
} from "lucide-react"

import type { DashboardRole, NavGroup } from "../types"

const admin = "/super-admin"
const owner = "/owner"

export const superAdminNav: NavGroup[] = [
  {
    title: "القائمة الرئيسية",
    items: [
      { label: "لوحة التحكم", href: `${admin}/dashboard`, icon: LayoutGrid },
      { label: "إدارة المستخدمين", href: `${admin}/users`, icon: UserCheck },
      { label: "إدارة الملاعب", href: `${admin}/pitches`, icon: Goal },
      { label: "إدارة الحجوزات", href: `${admin}/bookings`, icon: CalendarCheck },
      { label: "إدارة الرياضات", href: `${admin}/sports`, icon: Volleyball },
      { label: "إدارة المبارات و الفرق", href: `${admin}/matches`, icon: Trophy },
    ],
  },
  {
    title: "الإدارة المالية",
    items: [
      { label: "المدفوعات و المعاملات", href: `${admin}/payments`, icon: Wallet },
      { label: "طلبات الاسترداد و التأمين", href: `${admin}/refunds`, icon: ShieldCheck },
    ],
  },
  {
    title: "إدارة المحتوي و التفاعل",
    items: [
      { label: "التقييمات و البلاغات", href: `${admin}/reviews`, icon: MessageSquareWarning },
      { label: "العروض و الخصومات", href: `${admin}/offers`, icon: BadgePercent },
    ],
  },
  {
    title: "التقارير و النظام",
    items: [
      { label: "التقارير و الإحصائيات", href: `${admin}/reports`, icon: ChartLine },
      { label: "الدعم و الشكاوي", href: `${admin}/support`, icon: Headset },
      { label: "الإعدادات", href: `${admin}/settings`, icon: Settings },
    ],
  },
]

export const ownerNav: NavGroup[] = [
  {
    items: [
      { label: "لوحة التحكم", href: `${owner}/dashboard`, icon: LayoutGrid },
      { label: "الحجوزات", href: `${owner}/bookings`, icon: CalendarCheck },
      { label: "إدارة الملاعب", href: `${owner}/pitches`, icon: Goal },
      { label: "المدفوعات و الأرباح", href: `${owner}/earnings`, icon: Wallet },
      { label: "الملف الشخصي", href: `${owner}/profile`, icon: User },
    ],
  },
]


export const navByRole: Record<DashboardRole, NavGroup[]> = {
  "super-admin": superAdminNav,
  owner: ownerNav,
}
