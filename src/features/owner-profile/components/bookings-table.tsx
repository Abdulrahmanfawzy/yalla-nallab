import { cn } from "@/lib/utils"

import { paymentLabels } from "../config/booking-labels"
import type { BookingStatus, OwnerBooking } from "../types"
import { BookingStatusBadge } from "./booking-status-badge"
import { BookingActionButton } from "./booking-action-button"

const columns = [
  "العميل",
  "المبلغ",
  "الحالة",
  "طريقة الدفع",
  "التاريخ والوقت",
  "الإجراءات",
]

const amountColors: Record<BookingStatus, string> = {
  confirmed: "text-brand",
  pending: "text-warning",
  cancelled: "text-danger",
}

const cell = "h-16.75 border-b-[0.8px] border-line-strong px-3 text-sm text-ink"

type BookingsTableProps = {
  bookings: OwnerBooking[]
  onConfirm: (id: string) => void
  onCancel: (id: string) => void
  onContact: (id: string) => void
}

export function BookingsTable({
  bookings,
  onConfirm,
  onCancel,
  onContact,
}: BookingsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="-my-4 w-full min-w-200 border-separate border-spacing-x-0 border-spacing-y-4 text-start">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="h-10.25 border-b-[0.8px] border-line-strong px-3 text-start text-base font-medium whitespace-nowrap text-ink-soft"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="[&>tr:first-child>td]:h-18.75 [&>tr:first-child>td]:pt-2">
          {bookings.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="h-16.75 text-center text-sm text-ink-soft"
              >
                لا توجد حجوزات مطابقة للبحث
              </td>
            </tr>
          ) : (
            bookings.map((booking) => (
              <tr key={booking.id}>
                <td className={cell}>{booking.customer}</td>
                <td
                  className={cn(
                    cell,
                    "whitespace-nowrap",
                    amountColors[booking.status],
                  )}
                >
                  {booking.amount.toLocaleString("en-US")} ج.م
                </td>
                <td className={cell}>
                  <BookingStatusBadge status={booking.status} />
                </td>
                <td className={cell}>{paymentLabels[booking.paymentMethod]}</td>
                <td className={cn(cell, "whitespace-nowrap")}>
                  {booking.date} ، {booking.time}
                </td>
                <td className={cell}>
                  <div className="flex items-center gap-2">
                    {booking.status === "pending" && (
                      <BookingActionButton
                        variant="confirm"
                        onClick={() => onConfirm(booking.id)}
                      >
                        تأكيد
                      </BookingActionButton>
                    )}
                    {booking.status !== "cancelled" && (
                      <BookingActionButton
                        variant="cancel"
                        onClick={() => onCancel(booking.id)}
                      >
                        إلغاء
                      </BookingActionButton>
                    )}
                    <BookingActionButton
                      variant="contact"
                      onClick={() => onContact(booking.id)}
                    >
                      تواصل
                    </BookingActionButton>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}