// الصفوف نفس شكل Transaction بتاع المدفوعات، فبنعيد استخدام النوع بدل ما نكرره
export type { Transaction as RefundRequest } from "@/features/payments/types"

export type RefundDistributionItem = {
  label: string // totaly / partial
  count: number
  percent: number
  amount: number
  color: string // CSS variable
}
