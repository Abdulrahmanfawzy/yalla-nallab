import { CalendarCheck, CalendarX, CircleDollarSign, Undo2 } from "lucide-react"

import type { StatItem } from "@/features/dashboard/types"

export const ownerProfileStats: StatItem[] = [
  {
    id: "today-bookings",
    label: "حجوزات اليوم",
    value: "24 حجز",
    hint: "9% زيادة عن الشهر الماضي",
    icon: CalendarCheck,
    tone: "brand",
  },
  {
    id: "month-revenue",
    label: "إيرادات الشهر",
    value: "12,500 ج",
    hint: "7% زيادة عن الشهر الماضي",
    icon: CircleDollarSign,
    tone: "lime",
  },
  {
    id: "refunds",
    label: "إجمالي الاسترداد",
    value: "1,000",
    hint: "2% أقل عن الشهر الماضي",
    icon: Undo2,
    tone: "amber",
  },
  {
    id: "cancel-rate",
    label: "نسبة الإلغاء",
    value: "70%",
    hint: "مقارنة بالشهر الماضي",
    icon: CalendarX,
    tone: "danger",
  },
]