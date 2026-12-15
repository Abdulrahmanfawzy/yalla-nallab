"use client"

import {
  Banknote,
  CalendarCheck,
  ImageIcon,
  MapPin,
  Users,
} from "lucide-react"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { sportKindLabels, type Sport } from "../types"
import { PanelHeader, detailsPanelClass } from "./panel"

type DetailsSheetProps = {
  sport: Sport | null
  onOpenChange: (open: boolean) => void
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

function Box({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 space-y-1 rounded-lg border border-border bg-muted p-3">
      <p className="text-label-xs text-muted-foreground">{label}</p>
      <p className="text-label-md font-semibold">{value}</p>
    </div>
  )
}

function Metric({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: typeof MapPin
}) {
  return (
    <div className="flex-1 space-y-1 rounded-lg border border-border bg-muted p-3">
      <div className="flex items-center justify-between text-label-xs text-muted-foreground">
        <span>{label}</span>
        <Icon className="size-3.5" />
      </div>
      <p className="text-label-lg font-semibold">{value}</p>
    </div>
  )
}

export function DetailsSheet({ sport, onOpenChange }: DetailsSheetProps) {
  const maxBookings = sport
    ? Math.max(...sport.topVenues.map((v) => v.bookings), 1)
    : 1

  return (
    <Sheet open={sport !== null} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className={detailsPanelClass}
      >
        {sport && (
          <>
            <PanelHeader title="تفاصيل الرياضة" />

            <section className="space-y-4 rounded-xl border border-border bg-card p-4">
              {sport.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={sport.image}
                  alt={sport.name}
                  className="h-40 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-40 w-full items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <ImageIcon className="size-8" />
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <h3 className="text-label-lg font-semibold">المعلومات الأساسية</h3>
                <span className="inline-flex items-center gap-1 rounded-lg border border-line-brand bg-brand-subtle px-2 py-0.5 text-label-xs text-brand-bright">
                  <Users className="size-3" />
                  {sportKindLabels[sport.kind]}
                </span>
              </div>

              <p className="text-label-sm text-muted-foreground">
                {sport.description}
              </p>

              <div className="flex gap-2">
                <Box
                  label="سعة اللاعبين"
                  value={`من ${sport.minPlayers} إلى ${sport.maxPlayers} لاعبين`}
                />
                <Box label="تاريخ الإضافة" value={formatDate(sport.createdAt)} />
                <Box
                  label="حالة الرياضة"
                  value={sport.active ? "نشطة للحجز" : "غير نشطة"}
                />
              </div>
            </section>

            <section className="space-y-4 rounded-xl border border-border bg-card p-4">
              <h3 className="text-label-lg font-semibold">
                مؤشرات الأداء والإحصائيات
              </h3>

              <div className="flex gap-2">
                <Metric
                  label="إجمالي الإيرادات"
                  value={`${sport.revenue.toLocaleString("en-US")} ج.م`}
                  icon={Banknote}
                />
                <Metric
                  label="الملاعب المتوفرة"
                  value={sport.availableVenues.toLocaleString("en-US")}
                  icon={MapPin}
                />
                <Metric
                  label="عدد الحجوزات"
                  value={`${sport.bookingsCount.toLocaleString("en-US")} حجز`}
                  icon={CalendarCheck}
                />
              </div>

              {sport.topVenues.length > 0 && (
                <div className="space-y-3">
                  <p className="text-label-sm text-lime">
                    الأكثر طلباً: المدن التي تتوفر فيها الرياضة
                  </p>
                  {sport.topVenues.map((v) => (
                    <div key={v.name} className="space-y-1">
                      <div className="flex justify-between text-label-xs">
                        <span>{v.name}</span>
                        <span className="text-muted-foreground">
                          {v.bookings} حجز
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-lime"
                          style={{ width: `${(v.bookings / maxBookings) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}