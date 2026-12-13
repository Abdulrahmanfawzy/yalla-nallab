export type TransactionType = "payment" | "refund"
export type TransactionStatus = "success" | "pending" | "failed"

export type Transaction = {
  id: string
  venue: string
  type: TransactionType
  amount: number // دايمًا موجب، العلامة بتتحدد من النوع
  status: TransactionStatus
  method: string
  date: string
}

export type PaymentMethodShare = {
  label: string
  amount: number
  percent: number
  color: string // CSS variable، مثلًا "var(--brand)"
}

export type SportEarning = {
  sport: string
  amount: number
  percent: number
}