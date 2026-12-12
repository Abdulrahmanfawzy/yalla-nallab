"use client"

import { Shield, Trophy, UserPlus } from "lucide-react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useUrlParams } from "@/hooks/use-url-params"
import { MATCHES_TABS } from "../data"

const ICONS = { matches: Trophy, teams: Shield, requests: UserPlus }

export function MatchesTabs({ value }: { value: string }) {
  const { setParams } = useUrlParams()

  return (
<Tabs
  className="w-full gap-0"
  value={value}
  onValueChange={(v) => setParams({ tab: v === "matches" ? null : String(v), page: null, q: null })}
>
  <TabsList className="!h-[50px] w-full justify-start gap-6 rounded-none border-y border-line bg-[#1A2723] p-0 ps-6">
    {MATCHES_TABS.map(({ value: v, label, count }) => {
      const Icon = ICONS[v]
      return (
        <TabsTrigger
          key={v}
          value={v}
          className="h-full flex-none gap-2 rounded-none border-0 border-b-2 border-transparent !bg-transparent px-1 text-sm text-ink-soft !shadow-none data-[active]:!border-b-lime data-[active]:text-ink-strong data-[state=active]:!border-b-lime data-[state=active]:text-ink-strong"
        >
          <Icon className="size-4" />
          {label}
          <span className="grid min-w-5 place-items-center rounded-full bg-brand-deep px-1.5 text-label-xs text-brand-bright">
            {count}
          </span>
        </TabsTrigger>
      )
    })}
  </TabsList>
</Tabs>
  )
}
