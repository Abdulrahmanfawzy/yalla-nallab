import type { WorkingDay } from "../types"

export function WorkingHours({ days }: { days: WorkingDay[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-base font-bold text-ink">ساعات العمل</h4>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {days.map(({ day, hours }) => (
          <li
            key={day}
            className="flex flex-col items-center gap-1 rounded-xl border border-line-strong bg-surface-3 px-4 py-3 text-sm"
          >
            <span className="font-medium text-ink-soft">{day}</span>
            <span className="text-ink">{hours}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}