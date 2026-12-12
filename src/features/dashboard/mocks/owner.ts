import { CalendarCheck, Goal, PiggyBank, Star } from "lucide-react"

import type {
  BreakdownItem,
  DashboardUser,
  StatItem,
  TrendPeriod,
  TrendSeries,
} from "../types"
import { monthWeeks, toPoints, weekDays, yearMonths } from "./shared"

export const ownerUser: DashboardUser = {
  name: "يوسف علي",
  roleLabel: "صاحب ملعب",
}

export const ownerStats: StatItem[] = [
  {
    id: "revenue",
    label: "إجمالي إيرادات الملاعب",
    value: "100,000 ج.م",
    hint: "+15.3% عن الشهر الماضي",
    icon: PiggyBank,
    tone: "brand",
  },
  {
    id: "bookings",
    label: "إجمالي الحجوزات",
    value: "4,678",
    hint: "+12% عن الشهر الماضي",
    icon: CalendarCheck,
    tone: "amber",
  },
  {
    id: "pitches",
    label: "إجمالي الملاعب",
    value: "850",
    hint: "+22% عن الشهر الماضي",
    icon: Goal,
    tone: "lime",
  },
  {
    id: "rating",
    label: "تقييم الملاعب",
    value: "4.8 / 5",
    valueDir: "ltr",
    hint: "+37% عن الشهر الماضي",
    icon: Star,
    tone: "brand",
  },
]

export const ownerRevenueTrend: Record<TrendPeriod, TrendSeries> = {
  week: {
    total: "45,600 جنيه",
    change: "15.3%+",
    points: toPoints(weekDays, [48000, 54000, 57000, 56000, 70000, 74000, 82000]),
  },
  month: {
    total: "182,400 جنيه",
    change: "9.2%+",
    points: toPoints(monthWeeks, [41000, 52000, 47000, 42400]),
  },
  year: {
    total: "2,140,000 جنيه",
    change: "18.6%+",
    points: toPoints(
      yearMonths,
      [140000, 150000, 162000, 170000, 176000, 181000, 190000, 185000, 178000, 188000, 196000, 224000],
    ),
  },
}

export const ownerRevenueYTicks = [0, 25000, 50000, 75000, 100000]

export const bookingsByStatus: BreakdownItem[] = [
  { id: "completed", label: "الحجوزات المكتملة", value: 92, color: "var(--brand)" },
  { id: "upcoming", label: "الحجوزات القادمة", value: 24, color: "var(--lime)" },
  { id: "cancelled", label: "الحجوزات الملغاة", value: 12, color: "var(--danger)" },
]

export const bookingsByStatusChartOrder = ["upcoming", "cancelled", "completed"]
