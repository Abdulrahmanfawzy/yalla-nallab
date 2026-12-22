import type { TrendPoint } from "@/features/dashboard/types"

import type { PeakHour } from "../types"

export const monthlyRevenue: TrendPoint[] = [
  { label: "1 ديسمبر", value: 1500 },
  { label: "2 ديسمبر", value: 1900 },
  { label: "3 ديسمبر", value: 1300 },
  { label: "4 ديسمبر", value: 2300 },
  { label: "5 ديسمبر", value: 1700 },
  { label: "6 ديسمبر", value: 2000 },
  { label: "7 ديسمبر", value: 2600 },
]

export const revenueYTicks = [0, 1000, 2000, 3000]

export const peakHours: PeakHour[] = [
  { label: "6-9 ص", value: 20 },
  { label: "9-12 ص", value: 45 },
  { label: "12-3 م", value: 85 },
  { label: "3-6 م", value: 100 },
  { label: "6-9 م", value: 70 },
  { label: "9-12 م", value: 40 },
  { label: "12-6 ص", value: 15 },
]