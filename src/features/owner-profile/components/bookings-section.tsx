"use client"

import { UsersPagination } from "@/features/users/components/users-pagination"


import type { OwnerBooking } from "../types"
import { BookingsTable } from "./bookings-table"

import { CancelBookingDialog } from "./cancel-booking-dialog"
import { ContactClientDialog } from "./contact-client-dialog"
import { useBookingsTable } from "../hooks/use-booking-table"
import { BookingsToolbar } from "./booking-toolbar"


export function BookingsSection({ bookings }: { bookings: OwnerBooking[] }) {
  const table = useBookingsTable(bookings)

  return (
    <>
      <section
        aria-label="حجوزات الملعب"
        className="rounded-[14px] border border-line-strong bg-card px-6 pt-6 pb-8"
      >
        <BookingsToolbar
          search={table.search}
          onSearchChange={table.changeSearch}
        />

        <div className="pt-8">
          <BookingsTable
            bookings={table.rows}
            onConfirm={table.confirmBooking}
            onCancel={table.openCancel}
            onContact={table.openContact}
          />
        </div>
      </section>

      <UsersPagination
        page={table.page}
        pageCount={table.pageCount}
        pageSize={table.pageSize}
        from={table.from}
        to={table.to}
        total={table.total}
        onPageChange={table.changePage}
        onPageSizeChange={table.changePageSize}
      />

      <CancelBookingDialog
        open={table.dialog?.type === "cancel"}
        onOpenChange={(open) => !open && table.closeDialog()}
        onConfirm={table.confirmCancel}
      />

      <ContactClientDialog
        open={table.dialog?.type === "contact"}
        onOpenChange={(open) => !open && table.closeDialog()}
        clientName={table.selectedBooking?.customer}
        onSend={table.closeDialog}
      />
    </>
  )
}