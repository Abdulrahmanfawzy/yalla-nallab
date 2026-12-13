"use client"

import {
  Banknote,
  CalendarCheck,
  Clock,
  ImageIcon,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { Venue } from "../types"

type DetailsSheetProps = {
  venue: Venue | null
  onOpenChange: (open: boolean) => void
}

function StatCard({
  label,
  icon: Icon,
  children,
}: {
  label: string
  icon: LucideIcon
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2 rounded-xl border border-border bg-card p-3">
      <div className="flex items-center justify-between text-label-sm text-muted-foreground">
        <span>{label}</span>
        <Icon className="size-3.5" />
      </div>
      <div className="text-heading-7">{children}</div>
    </div>
  )
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon?: LucideIcon
  children: React.ReactNode
}) {
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-label-lg">{title}</h3>
        {Icon && <Icon className="size-4 text-brand-bright" />}
      </div>
      {children}
    </section>
  )
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-lg border border-line-brand bg-brand-subtle px-3 py-1 text-label-md text-brand-bright">
      {children}
    </span>
  )
}

export function DetailsSheet({ venue, onOpenChange }: DetailsSheetProps) {
  return (
    <Sheet open={venue !== null} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-md">
        {venue && (
          <>
            <SheetHeader className="border-b border-border">
              <SheetTitle className="text-heading-7">{venue.name}</SheetTitle>
            </SheetHeader>

            <div className="space-y-4 px-4 pb-6">
              {/* الصور */}
              <div className="space-y-2">
                {venue.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={venue.images[0]}
                    alt={venue.name}
                    className="h-52 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-52 w-full items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
                    <ImageIcon className="size-8" />
                  </div>
                )}
                {venue.images.length > 1 && (
                  <div className="flex gap-2">
                    {venue.images.map((src, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={src + i}
                        src={src}
                        alt=""
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* الأرقام */}
              <div className="grid grid-cols-3 gap-3">
                <StatCard label="إجمالي الإيرادات" icon={Banknote}>
                  {venue.revenue.toLocaleString("en-US")} ج.م
                </StatCard>
                <StatCard label="التقييم العام" icon={Star}>
                  {venue.rating.toFixed(1)}
                </StatCard>
                <StatCard label="عدد الحجوزات" icon={CalendarCheck}>
                  {venue.bookingsCount} حجز
                </StatCard>
              </div>

              <Section title="العنوان والموقع" icon={MapPin}>
                <p className="text-label-md">{venue.address || "—"}</p>
                <p className="text-label-sm text-muted-foreground">
                  المدينة: {venue.city} • المنطقة: {venue.area}
                </p>
              </Section>

              <Section title="بيانات التواصل و إدارة الملعب">
                <div className="space-y-2 text-label-md text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <User className="size-4" />
                    {venue.ownerName || "—"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="size-4" />
                    <span dir="ltr">{venue.phone || "—"}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="size-4" />
                    <span dir="ltr">{venue.email || "—"}</span>
                  </p>
                </div>
              </Section>

              <Section title="الرياضات المتاحة">
                <div className="flex flex-wrap gap-2">
                  {venue.sports.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </Section>

              <Section title="الأسعار بالساعة" icon={Wallet}>
                <p className="text-label-md">
                  {venue.pricePerHour.toLocaleString("en-US")} جنيه
                </p>
              </Section>

              {venue.cancellationPolicy && (
                <Section title="سياسة الإلغاء والاسترداد" icon={ShieldCheck}>
                  <p className="text-label-md">{venue.cancellationPolicy}</p>
                </Section>
              )}

              <Section title="مواعيد العمل" icon={Clock}>
                <p className="text-label-sm text-lime">
                  {venue.workingHours || "—"}
                </p>
                {venue.facilities.length > 0 && (
                  <>
                    <p className="flex items-center justify-between text-label-md">
                      المرافق والتجهيزات
                      <Sparkles className="size-4 text-lime" />
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {venue.facilities.map((f) => (
                        <span
                          key={f}
                          className="rounded-lg border border-border bg-muted px-3 py-1 text-label-md"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </Section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}