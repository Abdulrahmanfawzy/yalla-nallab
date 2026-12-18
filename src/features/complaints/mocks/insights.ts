import type { BreakdownItem, TrendPeriod } from "@/features/dashboard/types"

import type { PitchComplaintStat } from "../types"

export const topComplaintPitches: Record<TrendPeriod, PitchComplaintStat[]> = {
  week: [
    { id: "stars", name: "ملعب النجوم - خماسي", complaints: 6, risk: "warning" },
    { id: "palms", name: "نادي النخيل", complaints: 4, risk: "watch" },
    { id: "arena", name: "أرينا سبورتس", complaints: 3, risk: "normal" },
    { id: "goal", name: "ملاعب جول القاهرة", complaints: 2, risk: "normal" },
  ],
  month: [
    { id: "stars", name: "ملعب النجوم - خماسي", complaints: 19, risk: "warning" },
    { id: "palms", name: "نادي النخيل", complaints: 13, risk: "warning" },
    { id: "arena", name: "أرينا سبورتس", complaints: 8, risk: "watch" },
    { id: "goal", name: "ملاعب جول القاهرة", complaints: 5, risk: "normal" },
  ],
  year: [
    { id: "stars", name: "ملعب النجوم - خماسي", complaints: 164, risk: "warning" },
    { id: "palms", name: "نادي النخيل", complaints: 121, risk: "warning" },
    { id: "arena", name: "أرينا سبورتس", complaints: 77, risk: "watch" },
    { id: "goal", name: "ملاعب جول القاهرة", complaints: 52, risk: "normal" },
  ],
}

export const complaintReasons: BreakdownItem[] = [
  { id: "booking", label: "مشاكل في الحجز", value: 48, color: "var(--lime)" },
  { id: "payment", label: "مشاكل في الدفع", value: 24, color: "var(--brand)" },
  { id: "pitch", label: "مشاكل في الملعب", value: 14, color: "var(--background)" },
  { id: "other", label: "أخري", value: 14, color: "var(--amber-500)" },
]
