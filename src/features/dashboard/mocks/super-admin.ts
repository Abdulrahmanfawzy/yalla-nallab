import { CalendarCheck, Goal, PiggyBank, UserCheck } from "lucide-react"

import type {
  BreakdownItem,
  DashboardUser,
  StatItem,
  TrendPeriod,
  TrendSeries,
} from "../types"
import { monthWeeks, toPoints, weekDays, yearMonths } from "./shared"

export const superAdminUser: DashboardUser = {
  name: "زينة عصام",
  roleLabel: "المدير الرئيسي",
}

// Order = visual order from the right (the grid is RTL).
export const superAdminStats: StatItem[] = [
  {
    id: "users",
    label: "إجمالي المستخدمين",
    value: "12,450",
    hint: "+15.3% عن الشهر الماضي",
    icon: UserCheck,
    tone: "brand",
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
    id: "bookings",
    label: "إجمالي الحجوزات",
    value: "4,678",
    hint: "+12% عن الشهر الماضي",
    icon: CalendarCheck,
    tone: "amber",
  },
  {
    id: "revenue",
    label: "إجمالي الإيرادات",
    value: "100,000 ج.م",
    hint: "+37% عن الشهر الماضي",
    icon: PiggyBank,
    tone: "brand",
  },
]

export const superAdminBookingsTrend: Record<TrendPeriod, TrendSeries> = {
  week: {
    total: "2,450",
    change: "15.3%+",
    points: toPoints(weekDays, [520, 450, 780, 410, 650, 560, 700]),
  },
  month: {
    total: "9,820",
    change: "8.1%+",
    points: toPoints(monthWeeks, [2100, 2600, 2300, 2820]),
  },
  year: {
    total: "104,300",
    change: "21.4%+",
    points: toPoints(
      yearMonths,
      [6200, 6900, 7400, 8100, 8800, 9300, 9800, 9100, 8700, 9400, 10200, 11400],
    ),
  },
}

export const bookingsBySport: BreakdownItem[] = [
  { id: "football", label: "كرة قدم", value: 48, color: "var(--lime)" },
  { id: "padel", label: "البادل", value: 24, color: "var(--brand)" },
  { id: "tennis", label: "التنس", value: 14, color: "var(--surface-2)" },
  { id: "basketball", label: "كرة السلة", value: 9, color: "var(--surface-4)" },
  { id: "other", label: "أخري", value: 5, color: "var(--amber-500)" },
]

/** Slice order in the Figma donut (differs from the legend order). */
export const bookingsBySportChartOrder = ["football", "basketball", "padel", "tennis", "other"]
