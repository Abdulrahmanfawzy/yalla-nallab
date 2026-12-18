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
      { label: "إدارة الملاعب", href: `${admin}/venue`, icon: Goal },
      { label: "إدارة الحجوزات", href: `${admin}/booking`, icon: CalendarCheck },
      { label: "إدارة الرياضات", href: `${admin}/sports`, icon: Volleyball },
      { label: "إدارة المبارات و الفرق", href: `${admin}/matches-teams`, icon: Trophy },
    ],
  },
  {
    title: "الإدارة المالية",
    items: [
      { label: "المدفوعات و المعاملات", href: `${admin}/payments-transactions`, icon: Wallet },
      { label: "طلبات الاسترداد و التأمين", href: `${admin}/refund-requests`, icon: ShieldCheck },
    ],
  },
  {
    title: "إدارة المحتوي و التفاعل",
    items: [
      { label: "التقييمات و البلاغات", href: `${admin}/ratings`, icon: MessageSquareWarning },
      { label: "العروض و الخصومات", href: `${admin}/offers`, icon: BadgePercent },
    ],
  },
  {
    title: "التقارير و النظام",
    items: [
      { label: "التقارير و الإحصائيات", href: `${admin}/statistics`, icon: ChartLine },
      { label: "الدعم و الشكاوي", href: `${admin}/complaints`, icon: Headset },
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
