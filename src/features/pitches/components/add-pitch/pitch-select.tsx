"use client"

import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

export type SelectOption<T extends string = string> = {
  value: T
  label: string
}

type SelectProps<T extends string> = {
  value: T
  onValueChange: (value: T) => void
  options: readonly SelectOption<T>[]
  ariaLabel: string
  highlighted?: boolean
  size?: "md" | "sm"
  className?: string
  contentClassName?: string
  compact?: boolean
}

const sizes = {
  md: "h-11 rounded-[14px] px-4 text-sm font-medium",
  sm: "h-8 w-14 rounded-lg px-3 text-xs font-medium",
}

export function Select<T extends string>({
  value,
  onValueChange,
  options,
  ariaLabel,
  highlighted = false,
  size = "md",
  className,
  contentClassName,
  compact = false,
}: SelectProps<T>) {
  return (
    <SelectPrimitive.Root
      value={value}
      items={options}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next)
      }}
    >
      <SelectPrimitive.Trigger
        aria-label={ariaLabel}
        className={cn(
          "group flex w-full items-center justify-between gap-2 border text-start text-ink outline-hidden transition-colors focus-visible:border-line-brand",
          sizes[size],
          highlighted
            ? "border-brand/80 bg-brand/30"
            : "border-line-strong bg-surface-3",
          className,
        )}
      >
        <SelectPrimitive.Value>{options.find((o) => o.value === value)?.label ?? "اختر"}</SelectPrimitive.Value>
        <SelectPrimitive.Icon className="shrink-0 text-ink-soft transition-transform group-data-popup-open:rotate-180">
          <ChevronDown className={size === "md" ? "size-3.5" : "size-3"} aria-hidden />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          side="bottom"
          sideOffset={4}
          collisionAvoidance={{ side: "none" }}
          alignItemWithTrigger={false}
          className="z-50"
        >
       <SelectPrimitive.Popup
  className={cn(
    "max-h-[min(15rem,var(--available-height))] overflow-y-auto border border-line-strong bg-surface-3 shadow-[0_4px_7px] shadow-brand/30 outline-hidden",
    compact ? "w-28 max-h-[min(10rem,var(--available-height))]" : "min-w-(--anchor-width)",
    contentClassName,
  )}
>
            <SelectPrimitive.List className="flex flex-col gap-2 py-px">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="flex h-6.25 cursor-default items-center px-2.5 text-xs text-ink outline-hidden select-none data-highlighted:bg-brand/30 data-selected:bg-brand/20"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}
