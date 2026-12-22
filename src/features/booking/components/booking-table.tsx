"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "cn"
import { deleteBooking, updateBooking } from "../actions"
import {
  formatDuration,
  paymentMethodLabels,
  type Booking,
  type BookingStatus,
} from "../types"
import { DeleteDialog } from "./delete-dialog"
import { DetailsSheet } from "./details-sheet"
import { FormDialog } from "./form-dialog"
import { RowActions } from "./row-actions"

type BookingTableProps = {
  bookings: Booking[]
}

const statusLabels: Record<BookingStatus, string> = {
  completed: "مكتمل",
  confirmed: "مؤكد",
  pending: "قيد الانتظار",
  cancelled: "ملغي",
}

const statusStyles: Record<BookingStatus, string> = {
  completed: "border-transparent bg-brand-deep text-brand-bright",
  confirmed: "border-transparent bg-blue-500/20 text-blue-300",
  pending: "border-transparent bg-warning/20 text-warning",
  cancelled: "border-transparent bg-danger-deep text-red-200",
}

function formatStart(iso: string) {
  const d = new Date(iso)
  const date = d.toLocaleDateString("ar-EG", { day: "numeric", month: "long" })
  const time = d.toLocaleTimeString("ar-EG", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
  return `${date} , ${time}`
}

export function BookingTable({ bookings }: BookingTableProps) {
  const [selected, setSelected] = useState<Booking | null>(null)
  const [editing, setEditing] = useState<Booking | null>(null)
  const [deleting, setDeleting] = useState<Booking | null>(null)

  return (
    <>
      <Table className="min-w-max" style={{ tableLayout: "auto" }}>
        <TableHeader>
          <TableRow className="[&>th]:whitespace-nowrap [&>th]:px-3 [&>th]:text-start">
            <TableHead>رقم الحجز</TableHead>
            <TableHead>اسم المستخدم</TableHead>
            <TableHead>الرياضة</TableHead>
            <TableHead>التاريخ</TableHead>
            <TableHead>مدة الحجز</TableHead>
            <TableHead>المبلغ</TableHead>
            <TableHead>طريقة الدفع</TableHead>
            <TableHead>الحالة</TableHead>
            <TableHead>الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="[&_td]:whitespace-nowrap [&_td]:px-3 [&_td]:text-start">
          {bookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableCell className="text-label-md text-brand-bright">
                <span dir="ltr">{booking.code}</span>
              </TableCell>
              <TableCell className="text-label-md">
                {booking.userName}
              </TableCell>
              <TableCell className="text-label-md">{booking.sport}</TableCell>
              <TableCell className="text-label-md">
                {formatStart(booking.startAt)}
              </TableCell>
              <TableCell className="text-label-md">
                {formatDuration(booking.durationMinutes)}
              </TableCell>
              <TableCell className="text-label-md">
                {booking.amount.toLocaleString("ar-EG")} ج.م
              </TableCell>
              <TableCell className="text-label-md">
                {booking.paymentMethod
                  ? paymentMethodLabels[booking.paymentMethod]
                  : "غير محدد"}
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={cn(statusStyles[booking.status])}
                >
                  {statusLabels[booking.status]}
                </Badge>
              </TableCell>
              <TableCell>
                <RowActions
                  onView={() => setSelected(booking)}
                  onEdit={() => setEditing(booking)}
                  onDelete={() => setDeleting(booking)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <DetailsSheet
        booking={selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      />

      <FormDialog
        open={editing !== null}
        booking={editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null)
        }}
        onSubmit={async (values) => {
          if (!editing) return
          await updateBooking(editing.id, values)
          toast.success("تم حفظ تعديلات الحجز")
          setEditing(null)
        }}
      />

      <DeleteDialog
        booking={deleting}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
        onConfirm={async (b) => {
          await deleteBooking(b.id)
          toast.success(`تم حذف الحجز ${b.code}`)
          setDeleting(null)
        }}
      />
    </>
  )
}