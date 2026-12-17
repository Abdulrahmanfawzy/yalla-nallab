import { EllipsisVertical } from "lucide-react"

import { formatBookings, formatRegistrationDate } from "../lib/format"
import type { User } from "../types"
import { AccountStatusBadge } from "./account-status-badge"
import { PlayerLevelBadge } from "./player-level-badge"

const columns = [
  "المستخدم",
  "المدينة",
  "رقم الموبيل",
  "الحساب",
  "تاريخ التسجيل",
  "مستوي اللاعب",
  "عدد الحجوزات",
  "الإجراءات",
]

const cell = "h-16.75 border-b-[0.8px] border-line-strong px-3 text-sm text-ink"

export function UsersTable({ users }: { users: User[] }) {
  return (
    <div className="">
      <table className="-my-4 w-full  border-separate border-spacing-x-0 border-spacing-y-4 text-start">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="h-10.25 border-b-[0.8px] border-line-strong px-3 text-start text-base font-medium whitespace-nowrap text-ink-soft"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="[&>tr:first-child>td]:h-18.75 [&>tr:first-child>td]:pt-2">
          {users.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="h-16.75 text-center text-sm text-ink-soft"
              >
                لا توجد نتائج مطابقة للبحث أو الفلاتر المحددة
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td className={cell}>{user.name}</td>
                <td className={cell}>{user.city}</td>
                <td className={cell}>{user.phone}</td>
                <td className={cell}>
                  <AccountStatusBadge status={user.status} />
                </td>
                <td className={`${cell} whitespace-nowrap`}>
                  {formatRegistrationDate(user.registeredAt)}
                </td>
                <td className={cell}>
                  <PlayerLevelBadge level={user.level} />
                </td>
                <td className={`${cell} whitespace-nowrap text-brand`}>
                  {formatBookings(user.bookingsCount)}
                </td>
                <td className={cell}>
                  <button
                    type="button"
                    aria-label={`إجراءات ${user.name}`}
                    className="grid size-8 place-items-center rounded-lg text-ink transition-colors hover:bg-surface-4"
                  >
                    <EllipsisVertical className="size-4" aria-hidden />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
