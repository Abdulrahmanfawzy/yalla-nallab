"use client"

import { useMemo, useState } from "react"

import type { BookingDialog, OwnerBooking } from "../types"

export function useBookingsTable(initialBookings: OwnerBooking[]) {
  const [bookings, setBookings] = useState(initialBookings)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [dialog, setDialog] = useState<BookingDialog | null>(null)

  const filtered = useMemo(() => {
    const query = search.trim()
    if (!query) return bookings

    return bookings.filter(
      (booking) =>
        booking.customer.includes(query) || booking.date.includes(query),
    )
  }, [bookings, search])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const startIndex = (currentPage - 1) * pageSize
  const rows = filtered.slice(startIndex, startIndex + pageSize)

  const selectedBooking = bookings.find(
    (booking) => booking.id === dialog?.bookingId,
  )

  function changeSearch(value: string) {
    setSearch(value)
    setPage(1)
  }

  function changePageSize(size: number) {
    setPageSize(size)
    setPage(1)
  }

  function updateStatus(id: string, status: OwnerBooking["status"]) {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === id ? { ...booking, status } : booking,
      ),
    )
  }

  function confirmBooking(id: string) {
    updateStatus(id, "confirmed")
  }

  function openCancel(id: string) {
    setDialog({ type: "cancel", bookingId: id })
  }

  function openContact(id: string) {
    setDialog({ type: "contact", bookingId: id })
  }

  function closeDialog() {
    setDialog(null)
  }

  function confirmCancel() {
    if (dialog) updateStatus(dialog.bookingId, "cancelled")
    setDialog(null)
  }

  return {
    search,
    rows,
    total: filtered.length,
    page: currentPage,
    pageCount,
    pageSize,
    from: rows.length ? startIndex + 1 : 0,
    to: startIndex + rows.length,
    dialog,
    selectedBooking,
    changeSearch,
    changePage: setPage,
    changePageSize,
    confirmBooking,
    openCancel,
    openContact,
    closeDialog,
    confirmCancel,
  }
}