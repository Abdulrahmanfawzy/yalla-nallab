import type { BookingStatus, PaymentMethod } from "../types"

export const statusLabels: Record<BookingStatus, string> = {
  confirmed: "مؤكد",
  pending: "معلقة",
  cancelled: "ملغي",
}

export const paymentLabels: Record<PaymentMethod, string> = {
  "vodafone-cash": "فودافون كاش",
  visa: "فيزا",
  instapay: "انستا باي",
}