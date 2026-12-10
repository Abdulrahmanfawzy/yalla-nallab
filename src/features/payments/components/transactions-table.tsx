import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { TYPE_LABEL } from "../data"
import type { Transaction } from "../types"
import { StatusBadge } from "./status-badge"

const HEADERS = ["الملعب", "رقم المعاملة", "النوع", "المبلغ", "الحالة", "طريقة الدفع", "التاريخ و الوقت"]

export function TransactionsTable({ rows }: { rows: Transaction[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="h-[64px] border-line hover:bg-transparent">
          {HEADERS.map((h) => (
            <TableHead key={h} className="ps-4 pe-4 text-sm font-medium text-ink-soft">
              {h}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>

      <TableBody>
        {rows.length === 0 && (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={HEADERS.length} className="h-[88px] text-center text-ink-soft">
              لا توجد نتائج مطابقة للبحث
            </TableCell>
          </TableRow>
        )}

        {rows.map((t) => {
          const isRefund = t.type === "refund"
          return (
            <TableRow key={t.id} className="h-[88px] border-line hover:bg-surface-3/40">
              <TableCell className="ps-4 pe-4 text-sm text-ink">{t.venue}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{t.id}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{TYPE_LABEL[t.type]}</TableCell>
              <TableCell
                className={cn("ps-4 pe-4 text-sm", isRefund ? "text-red-400" : "text-brand-bright")}
              >
                {isRefund && "-"}
                {t.amount.toLocaleString("en-US")} ج
              </TableCell>
              <TableCell className="ps-4 pe-4">
                <StatusBadge status={t.status} />
              </TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{t.method}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{t.date}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}