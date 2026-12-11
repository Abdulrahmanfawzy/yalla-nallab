import { ArrowLeft } from "lucide-react"
import Link from "next/link"

import type { BookingRow } from "../types"
import { DashboardCard } from "./dashboard-card"
import { StatusBadge } from "./status-badge"

const columns = [
  "رقم الحجز",
  "اسم المستخدم",
  "الملعب",
  "التاريخ",
  "الرياضة",
  "المبلغ",
  "الحالة",
] as const

type RecentBookingsTableProps = {
  bookings: BookingRow[]
  viewAllHref: string
}

export function RecentBookingsTable({
  bookings,
  viewAllHref,
}: RecentBookingsTableProps) {
  return (
    <DashboardCard
      title="أحدث الحجوزات"
      description="اخر عمليات الحجز علي المنصة"
      action={
        <Link
          href={viewAllHref}
          className="inline-flex h-10.5 items-center gap-1 rounded-lg px-4 text-base font-medium text-brand transition-colors hover:text-brand-bright"
        >
          عرض الكل
          <ArrowLeft className="size-4" aria-hidden />
        </Link>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-176 text-start">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="h-10.25 border-b border-line-strong px-3 text-start text-base font-medium text-ink-soft"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="h-16.75 border-b border-line-strong px-3 text-sm text-brand">
                  {booking.code}
                </td>
                <td className="h-16.75 border-b border-line-strong px-3 text-sm text-ink">
                  {booking.user}
                </td>
                <td className="h-16.75 border-b border-line-strong px-3 text-sm text-ink">
                  {booking.pitch}
                </td>
                <td className="h-16.75 border-b border-line-strong px-3 text-sm whitespace-nowrap text-ink">
                  {booking.date}
                </td>
                <td className="h-16.75 border-b border-line-strong px-3 text-sm text-ink">
                  {booking.sport}
                </td>
                <td className="h-16.75 border-b border-line-strong px-3 text-sm whitespace-nowrap text-ink">
                  {booking.amount}
                </td>
                <td className="h-16.75 border-b border-line-strong px-3">
                  <StatusBadge status={booking.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  )
}
