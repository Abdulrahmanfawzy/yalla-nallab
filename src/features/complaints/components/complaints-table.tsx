import { cn } from "@/lib/utils"

import {
  categoryLabels,
  priorityLabels,
  statusLabels,
} from "../config/complaint-options"
import type { Complaint, ComplaintPriority, ComplaintStatus } from "../types"
import { ToneBadge, type BadgeTone } from "./tone-badge"

const columns = [
  "رقم الشكوى",
  "المستخدم",
  "نوع الشكوى",
  "التصنيف",
  "الأولوية",
  "الحالة",
]

const statusTones: Record<ComplaintStatus, BadgeTone> = {
  open: "danger",
  pending: "warning",
  resolved: "success",
}

const priorityColors: Record<ComplaintPriority, string> = {
  high: "text-[#aa4434]",
  medium: "text-[#f80]",
  low: "text-lime-soft",
}

const cell =
  "h-16.75 border-b-[0.8px] border-line-strong px-3 text-center text-base text-ink"

export function ComplaintsTable({ complaints }: { complaints: Complaint[] }) {
  return (
    <div className="overflow-x-auto px-4">
      <table className="-my-4 w-full min-w-240 border-separate border-spacing-x-0 border-spacing-y-4">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={cn(
                  "h-10.25 border-b-[0.8px] border-line-strong px-3 text-base font-medium whitespace-nowrap text-ink-soft",
                  index === 0 ? "text-start" : "text-center",
                )}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="[&>tr:first-child>td]:h-18.75 [&>tr:first-child>td]:pt-2">
          {complaints.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="h-16.75 text-center text-sm text-ink-soft"
              >
                لا توجد شكاوى مطابقة للبحث أو الفلاتر المحددة
              </td>
            </tr>
          ) : (
            complaints.map((complaint) => (
              <tr key={complaint.id}>
                <td className={cn(cell, "text-start text-brand")}>
                  {complaint.code}
                </td>
                <td className={cell}>{complaint.user}</td>
                <td className={cell}>{complaint.subject}</td>
                <td className={cell}>{categoryLabels[complaint.category]}</td>
                <td
                  className={cn(
                    cell,
                    "text-sm",
                    priorityColors[complaint.priority],
                  )}
                >
                  {priorityLabels[complaint.priority]}
                </td>
                <td className={cell}>
                  <ToneBadge tone={statusTones[complaint.status]}>
                    {statusLabels[complaint.status]}
                  </ToneBadge>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
