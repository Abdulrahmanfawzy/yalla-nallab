"use client"

import { useState } from "react"

import { PeriodTabs } from "@/features/dashboard/components/period-tabs"
import type { TrendPeriod } from "@/features/dashboard/types"

import { riskLabels } from "../config/complaint-options"
import type { PitchComplaintStat, PitchRisk } from "../types"
import { ToneBadge, type BadgeTone } from "./tone-badge"

const riskTones: Record<PitchRisk, BadgeTone> = {
  warning: "danger",
  watch: "warning",
  normal: "success",
}

type TopComplaintPitchesCardProps = {
  data: Record<TrendPeriod, PitchComplaintStat[]>
}

export function TopComplaintPitchesCard({ data }: TopComplaintPitchesCardProps) {
  const [period, setPeriod] = useState<TrendPeriod>("week")

  return (
    <section className="flex flex-col gap-6 rounded-[24px] bg-surface-3 px-8.75 py-4 xl:h-107.5">
      <header className="flex items-center justify-between gap-4">
        <h3 className="text-base text-ink-strong">أكثر الملاعب شكاوي</h3>
        <PeriodTabs variant="outlined" value={period} onChange={setPeriod} />
      </header>

      <hr className="border-t border-ink-soft" />

      <ul className="flex flex-col gap-3.5">
        {data[period].map((pitch) => (
          <li
            key={pitch.id}
            className="flex h-16 items-start justify-between border-b border-ink-soft pe-9"
          >
            <p className="text-base text-ink-strong">
              {pitch.name}
              <br />
              {pitch.complaints} شكاوي
            </p>
            <span className="mt-1.75">
              <ToneBadge tone={riskTones[pitch.risk]}>
                {riskLabels[pitch.risk]}
              </ToneBadge>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
