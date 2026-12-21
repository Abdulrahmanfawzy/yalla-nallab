import type { BookingStatus, OwnerBooking, PaymentMethod } from "../types"

type Row = [
  customer: string,
  amount: number,
  status: BookingStatus,
  paymentMethod: PaymentMethod,
  date: string,
  time: string,
]

const rows: Row[] = [
  ["بدر صالح", 500, "confirmed", "vodafone-cash", "20 نوفمبر", "02:00 ص"],
  ["محمد إسماعيل", 300, "confirmed", "visa", "21 نوفمبر", "02:00 م"],
  ["خالد حسام", 400, "pending", "instapay", "22 نوفمبر", "05:30 م"],
  ["سيد أسامة", 300, "cancelled", "vodafone-cash", "23 نوفمبر", "11:00 ص"],
  ["أحمد خالد", 250, "confirmed", "instapay", "24 نوفمبر", "02:40 م"],
  ["مريم حسن", 350, "confirmed", "visa", "25 نوفمبر", "04:00 م"],
  ["يوسف علي", 450, "pending", "vodafone-cash", "25 نوفمبر", "06:30 م"],
  ["نور الدين", 300, "cancelled", "instapay", "26 نوفمبر", "09:00 ص"],
  ["سارة إبراهيم", 500, "confirmed", "visa", "26 نوفمبر", "08:00 م"],
  ["محمود سمير", 400, "confirmed", "instapay", "27 نوفمبر", "03:30 م"],
  ["هدى خالد", 250, "pending", "vodafone-cash", "27 نوفمبر", "05:00 م"],
  ["كريم فتحي", 600, "confirmed", "visa", "28 نوفمبر", "07:00 م"],
  ["ياسمين طارق", 300, "confirmed", "instapay", "28 نوفمبر", "10:00 ص"],
  ["عمر وائل", 350, "cancelled", "vodafone-cash", "29 نوفمبر", "01:00 م"],
  ["منى أشرف", 500, "confirmed", "visa", "29 نوفمبر", "09:30 م"],
  ["حسام رضا", 400, "pending", "instapay", "30 نوفمبر", "04:30 م"],
  ["دينا مصطفى", 300, "confirmed", "vodafone-cash", "30 نوفمبر", "06:00 م"],
  ["أحمد سعيد", 450, "confirmed", "visa", "1 ديسمبر", "08:30 م"],
  ["ليلى ماهر", 500, "confirmed", "instapay", "1 ديسمبر", "10:00 م"],
  ["خالد عادل", 250, "cancelled", "visa", "2 ديسمبر", "12:00 م"],
  ["رنا ياسر", 350, "confirmed", "vodafone-cash", "3 ديسمبر", "07:30 م"],
  ["باسم نبيل", 400, "pending", "instapay", "3 ديسمبر", "09:00 م"],
]

export const ownerBookings: OwnerBooking[] = rows.map(
  ([customer, amount, status, paymentMethod, date, time], index) => ({
    id: `booking-${index + 1}`,
    customer,
    amount,
    status,
    paymentMethod,
    date,
    time,
  }),
)