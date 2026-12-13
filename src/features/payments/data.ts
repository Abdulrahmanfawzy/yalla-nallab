import { DollarSign, Undo2, Volleyball, Wallet } from "lucide-react"

import type { PaymentMethodShare, SportEarning, Transaction } from "./types"

export const PAYMENTS_STATS = [
  { title: "إجمالي المدفوعات", value: "12,550", hint: "+4% زيادة عن البارحة", icon: Wallet, decorated: true },
  { title: "مستحقات الملاعب", value: "8,000", hint: "+5% زيادة عن البارحة", icon: Volleyball },
  { title: "المستردات", value: "1,000", hint: "-2% أقل عن البارحة", icon: Undo2 },
  { title: "صافي الربح", value: "5,500", hint: "+5% زيادة عن البارحة", icon: DollarSign },
]

export const PAYMENTS_TOTAL = 12550

// الأرقام زي التصميم بالظبط (النسب مجموعها مش 100%، تنبيه للمصمم)
export const PAYMENT_METHODS: PaymentMethodShare[] = [
  { label: "فودافون كاش", amount: 1500, percent: 58, color: "var(--brand)" },
  { label: "انستا باي", amount: 800, percent: 27, color: "var(--surface-2)" },
  { label: "كاش", amount: 500, percent: 58, color: "var(--lime)" },
]

export const SPORTS_EARNINGS: SportEarning[] = [
  { sport: "كرة القدم", amount: 1500, percent: 58 },
  { sport: "البادل", amount: 900, percent: 28 },
  { sport: "السلة", amount: 500, percent: 18 },
  { sport: "التنس", amount: 1500, percent: 10 },
]

// 3 صفوف: ناجح / معلقة / فشلت
export const TRANSACTIONS: Transaction[] = [
  { id: "T-1220", venue: "طلائع الزيتون", type: "payment", amount: 200, status: "success", method: "فودافون كاش", date: "20 نوفمبر - 10:02 ص" },
  { id: "T-1222", venue: "الأبطال", type: "refund", amount: 430, status: "pending", method: "انستا باي", date: "22 نوفمبر - 5:30 م" },
  { id: "T-1223", venue: "ناصر كات", type: "payment", amount: 900, status: "failed", method: "فودافون كاش", date: "23 نوفمبر - 11:06 ص" },
]

export const TYPE_LABEL = { payment: "دفع", refund: "استرداد" } as const

export function getTransactions({ q, page, pageSize }: { q: string; page: number; pageSize: number }) {
  const term = q.trim().toLowerCase()
  const filtered = term
    ? TRANSACTIONS.filter((t) => t.venue.includes(term) || t.id.toLowerCase().includes(term))
    : TRANSACTIONS

  const start = (page - 1) * pageSize
  return { rows: filtered.slice(start, start + pageSize), total: filtered.length }
}