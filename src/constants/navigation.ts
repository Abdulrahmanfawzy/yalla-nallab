import {
    BadgePercent,
    CalendarCheck,
    ChartLine,
    Headset,
    LandPlot,
    LayoutGrid,
    ShieldCheck,
    Settings,
    Star,
    Trophy,
    UserCog,
    Volleyball,
    Wallet,
    type LucideIcon,
  } from "lucide-react"
  
  export type NavItem = { label: string; href: string; icon: LucideIcon }
  export type NavGroup = { label: string; items: NavItem[] }
  
  // href = "#" لحد ما الصفحات تتعمل
  export const NAV_GROUPS: NavGroup[] = [
    {
      label: "القائمة الرئيسية",
      items: [
        { label: "لوحة التحكم", href: "/super-admin/dashboard", icon: LayoutGrid },
        { label: "إدارة المستخدمين", href: "/super-admin/users", icon: UserCog },
        { label: "إدارة الملاعب", href: "/super-admin/venue", icon: LandPlot },
        { label: "إدارة الحجوزات", href: "/super-admin/booking", icon: CalendarCheck },
        { label: "إدارة الرياضات", href: "#", icon: Volleyball },
        { label: "إدارة المباريات و الفرق", href: "/dashboard/matches-teams", icon: Trophy },
      ],
    },
    {
      label: "الإدارة المالية",
      items: [
        { label: "المدفوعات و المعاملات", href: "/dashboard/payments-transactions", icon: Wallet },
        { label: "طلبات الاسترداد و التأمين", href: "/dashboard/refund-requests", icon: ShieldCheck },
      ],
    },
    {
      label: "إدارة المحتوى و التفاعل",
      items: [
     { label: "التقييمات و البلاغات", href: "/dashboard/ratings", icon: Star },
        { label: "العروض و الخصومات", href: "/dashboard/offers", icon: BadgePercent },
      ],
    },
    {
      label: "التقارير و النظام",
      items: [
        { label: "التقارير و الإحصائيات", href: "/super-admin/statistics", icon: ChartLine },
        { label: "الدعم و الشكاوي", href: "#", icon: Headset },
        { label: "الإعدادات", href: "#", icon: Settings },
      ],
    },
  ]
  