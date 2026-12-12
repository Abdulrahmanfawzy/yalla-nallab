import { ChartPie, DollarSign, Volleyball, Wallet } from "lucide-react"

import type { Transaction } from "@/features/payments/types"
import type { RefundDistributionItem } from "./types"

export const REFUNDS_STATS = [
  { title: "إجمالي المستردات", value: "5,000", hint: "-4% أقل عن البارحة", icon: Wallet },
  { title: "نصيب الملاعب", value: "4,000", hint: "-2% أقل عن البارحة", icon: Volleyball },
  { title: "نصيب التطبيق", value: "1,000", hint: "+5% زيادة عن البارحة", icon: DollarSign },
]

export const REFUNDS_DISTRIBUTION = {
  title: "توزيع المستردات",
  icon: ChartPie,
  items: [
    { label: "جزئي", count: 100, percent: 70, amount: 3800, color: "var(--brand)" },
    { label: "كامل", count: 22, percent: 30, amount: 1200, color: "var(--lime)" },
  ] satisfies RefundDistributionItem[],
}

// أول 5 صفوف زي التصميم بالظبط، والباقي داتا وهمية لحد ما الـ API يجهز (إجمالي 22)
export const REFUND_REQUESTS: Transaction[] = [
  { id: "T-1220", venue: "طلائع الزيتون", type: "payment", amount: 200, status: "success", method: "فودافون كاش", date: "20 نوفمبر - 10:02 ص" },
  { id: "T-1221", venue: "نادي الشمس", type: "payment", amount: 550, status: "success", method: "فيزا", date: "21 نوفمبر - 3:22 م" },
  { id: "T-1222", venue: "الأبطال", type: "refund", amount: 430, status: "pending", method: "انستا باي", date: "22 نوفمبر - 5:30 م" },
  { id: "T-1223", venue: "ناصر كات", type: "payment", amount: 900, status: "failed", method: "فودافون كاش", date: "23 نوفمبر - 11:06 ص" },
  { id: "T-1224", venue: "النصر", type: "payment", amount: 250, status: "success", method: "انستا باي", date: "23 نوفمبر - 2:40 م" },
  ...Array.from({ length: 17 }, (_, i): Transaction => {
    const venues = ["طلائع الزيتون", "نادي الشمس", "الأبطال", "ناصر كات", "النصر"]
    const methods = ["فودافون كاش", "فيزا", "انستا باي"]
    const statuses = ["success", "pending", "failed"] as const
    return {
      id: `T-${1225 + i}`,
      venue: venues[i % venues.length],
      type: i % 4 === 2 ? "refund" : "payment",
      amount: 150 + ((i * 70) % 800),
      status: statuses[i % statuses.length],
      method: methods[i % methods.length],
      date: `${24 + (i % 6)} نوفمبر - ${(i % 11) + 1}:${i % 2 ? "15" : "40"} ${i % 2 ? "م" : "ص"}`,
    }
  }),
]

export function getRefundRequests({ q, page, pageSize }: { q: string; page: number; pageSize: number }) {
  const term = q.trim().toLowerCase()
  const filtered = term
    ? REFUND_REQUESTS.filter((t) => t.venue.includes(term) || t.id.toLowerCase().includes(term))
    : REFUND_REQUESTS

  const start = (page - 1) * pageSize
  return { rows: filtered.slice(start, start + pageSize), total: filtered.length }
}
