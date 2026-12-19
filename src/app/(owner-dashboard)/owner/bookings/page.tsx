// app/owner/bookings/page.tsx
import type { Metadata } from "next"

import { PageIntro } from "@/features/dashboard/components/page-intro"
import { BookingList } from "@/features/booking/components/booking-list"
import { PageActions } from "@/features/booking/components/page-actions"
import type { RawParams } from "@/features/booking/filters"

export const metadata: Metadata = { title: "الحجوزات | يلا نلعب" }

export default function OwnerBookingsPage({
  searchParams,
}: {
  searchParams: Promise<RawParams>
}) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <PageIntro
          title="مرحبا بك في يلا نلعب"
          description="متابعة وإدارة جميع حجوزات المستخدمين والملاعب علي منصة يلا نلعب."
        />
        <PageActions />
      </div>

      <BookingList searchParams={searchParams} />
    </>
  )
}