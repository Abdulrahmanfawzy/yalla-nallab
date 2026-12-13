"use client"

import { CalendarCheck, CreditCard, ImageIcon, Trophy } from "lucide-react"
import {
  Sheet,
  SheetContent
} from "@/components/ui/sheet"
import { PanelHeader, detailsPanelClass } from "./panel"
import {
  bookingTypeLabels,
  formatDuration,
  paymentMethodLabels,
  type Booking,
} from "../types"

type DetailsSheetProps = {
  booking: Booking | null
  onOpenChange: (open: boolean) => void
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-label-sm text-muted-foreground">{label}</p>
      <p className="text-label-md font-semibold">{value}</p>
    </div>
  )
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon: typeof CalendarCheck
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-label-lg">{title}</h3>
        <Icon className="size-4 text-brand-bright" />
      </div>
      {children}
    </section>
  )
}

function formatCreated(iso: string) {
  const d = new Date(iso)
  const date = d.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
  const time = d.toLocaleTimeString("ar-EG", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
  return `${date} - ${time}`
}

export function DetailsSheet({ booking, onOpenChange }: DetailsSheetProps) {
  return (
    <Sheet open={booking !== null} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className={detailsPanelClass}
      >
        {booking && (
          <>
            <PanelHeader title="تفاصيل الحجز" />

            <div className="space-y-6">
              <Section title="معلومات الحجز" icon={CalendarCheck}>
                <div className="grid grid-cols-3 gap-3">
                  <Field
                    label="نوع الحجز"
                    value={bookingTypeLabels[booking.bookingType]}
                  />
                  <Field label="رقم الحجز" value={booking.code} />
                  <Field
                    label="مدة الحجز"
                    value={formatDuration(booking.durationMinutes)}
                  />
                </div>
                <Field
                  label="تاريخ إنشاء الحجز"
                  value={formatCreated(booking.createdAt)}
                />
              </Section>

              <Section title="معلومات الدفع" icon={CreditCard}>
                <div className="grid grid-cols-3 gap-3">
                  <Field
                    label="قيمة الحجز"
                    value={`${booking.amount.toLocaleString("en-US")} جنيه`}
                  />
                  <Field
                    label="طريقة الدفع"
                    value={paymentMethodLabels[booking.paymentMethod]}
                  />
                  <Field
                    label="قيمة العربون (Deposit)"
                    value={`${booking.deposit.toLocaleString("en-US")} جنيه`}
                  />
                </div>
              </Section>

              <section className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative">
                  {booking.venueImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={booking.venueImage}
                      alt={booking.venueName}
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-44 w-full items-center justify-center bg-muted text-muted-foreground">
                      <ImageIcon className="size-8" />
                    </div>
                  )}
                  <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-lg bg-background/80 px-2 py-1 text-label-sm text-lime">
                    <Trophy className="size-3.5" />
                    {booking.sport}
                  </span>
                </div>
                <div className="space-y-1 p-4">
                  <p className="text-label-sm text-muted-foreground">
                    بيانات الملعب
                  </p>
                  <p className="text-label-lg">{booking.venueName}</p>
                  <p className="text-label-sm text-lime">
                    {booking.venueAddress}
                  </p>
                </div>
              </section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}