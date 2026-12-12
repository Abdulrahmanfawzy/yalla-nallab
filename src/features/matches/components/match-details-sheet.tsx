"use client"

import Image from "next/image"
import stadiumImg from "@/assets/images/stadium.png" 
import { Trophy, X } from "lucide-react"
import type { ReactNode } from "react"

import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { LEVEL_LABEL } from "../data"
import type { MatchDetails, MatchPlayer } from "../types"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  details: MatchDetails | undefined
}

export function MatchDetailsSheet({ open, onOpenChange, details }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side ="left">
        <header className="flex h-16 shrink-0 items-center justify-between ps-6 pe-4">
          <SheetTitle>تفاصيل المباراة</SheetTitle>
         
        </header>

        {details ? (
          <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-6">
            <MatchInfoCard details={details} />
            <VenueCard details={details} />
            <PlayersCard players={details.players} />
          </div>
        ) : (
          <p className="py-16 text-center text-ink-soft">لا توجد تفاصيل لهذه المباراة</p>
        )}
      </SheetContent>
    </Sheet>
  )
}

/* ---------- الكارت الأول: معلومات المباراة ---------- */

function MatchInfoCard({ details }: { details: MatchDetails }) {
  return (
    <section className="space-y-4 rounded-2xl border border-line bg-surface-3 p-4">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-strong">
        <Trophy className="size-4 text-lime" />
        معلومات المباراة
      </h3>

      {/* في RTL أول عنصر بيظهر على اليمين، فالترتيب هنا هو ترتيب التصميم من اليمين للشمال */}
      <dl className="grid grid-cols-3 gap-x-3 gap-y-4">
        <InfoItem label="الرياضة" value={details.sport} />
        <InfoItem label="رقم المباراة" value={details.id} />
        <InfoItem label="نوع المباراة" value={details.type} />
        <InfoItem label="مستوى اللعب" value={LEVEL_LABEL[details.level]} />
        <InfoItem label="تاريخ المباراة" value={details.date} />
        <InfoItem label="وقت البداية والنهاية" value={details.time} />
      </dl>
    </section>
  )
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <dt className="text-label-sm text-ink-soft">{label}</dt>
      <dd className="text-sm font-semibold text-ink-strong">{value}</dd>
    </div>
  )
}

/* ---------- الكارت التاني: الملعب ---------- */

function VenueCard({ details }: { details: MatchDetails }) {
  const { venue, sport } = details

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface-3">
      <div className="relative h-24 bg-gradient-to-br from-brand-deep to-surface-2">
      <div className="relative h-24 bg-gradient-to-br from-brand-deep to-surface-2">
  <Image
    src={stadiumImg}
    alt={venue.name}
    fill
    sizes="420px"
    className="object-cover"
  />
  <span className="absolute end-2 top-2 ...">
    ...
  </span>
</div>
        <span className="absolute end-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-label-xs text-lime backdrop-blur">
          <Trophy className="size-3" />
          {sport}
        </span>
      </div>

      <div className="space-y-1 p-4">
        <p className="text-label-sm text-ink-soft">بيانات الملعب</p>
        <p className="text-sm font-bold text-ink-strong">{venue.name}</p>
        <p className="text-label-sm text-lime">{venue.address}</p>
      </div>
    </section>
  )
}

/* ---------- الكارت التالت: اللاعبين ---------- */

function PlayersCard({ players }: { players: MatchDetails["players"] }) {
  // المتبقي بنحسبه مش بنخزنه: مصدر واحد للحقيقة، ومنقدرش نخليه ينقص عن صفر
  const remaining = Math.max(0, players.required - players.registered)

  return (
    <section className="space-y-4 rounded-2xl border border-line bg-surface-3 p-4">
      <h3 className="text-sm font-semibold text-ink-strong">معلومات اللاعبين المشاركين</h3>

      <div className="grid grid-cols-3 gap-2">
        <StatTile label="العدد المطلوب" value={players.required} />
        <StatTile label="المسجلون حاليا" value={players.registered} />
        <StatTile label="الأماكن المتبقية" value={remaining} />
      </div>

      <ul className="space-y-2">
        {players.list.map((p) => (
          <PlayerRow key={p.id} player={p} />
        ))}
      </ul>
    </section>
  )
}

function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1 rounded-xl bg-surface-2 p-3">
      <p className="text-label-xs text-ink-soft">{label}</p>
      <p className="text-sm font-bold text-ink-strong">{value}</p>
    </div>
  )
}

const STATUS = {
  confirmed: { label: "مؤكد", className: "bg-brand-deep text-brand-bright" },
  pending: { label: "قيد الانتظار", className: "bg-amber-800 text-amber-400" },
} as const

/** أول حرف من أول كلمتين: "زياد يوسف أحمد" => "زي" */
function getInitials(name: string): ReactNode {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
}

function PlayerRow({ player }: { player: MatchPlayer }) {
  const status = STATUS[player.status]

  return (
    <li className="flex items-center gap-3 rounded-xl bg-surface-2 p-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-bright/70 text-label-xs font-bold text-brand-deep">
        {getInitials(player.name)}
      </span>

      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="truncate text-sm font-semibold text-ink-strong">{player.name}</p>
        <p className="text-label-xs text-ink-soft">
          انضم: {player.joinedAt} • المستوى: {LEVEL_LABEL[player.level]}
        </p>
      </div>

      <span className={cn("shrink-0 rounded-md px-2 py-1 text-label-xs", status.className)}>
        {status.label}
      </span>
    </li>
  )
}
