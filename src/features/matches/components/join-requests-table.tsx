import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { JOIN_REQUEST_TYPE_LABEL, LEVEL_LABEL } from "../data"
import type { JoinRequest } from "../types"

const HEADERS = ["اللاعب", "نوع الطلب", "الرياضة", "تاريخ الطلب", "الفريق / المباراة", "مستوى اللاعب"]

export function JoinRequestsTable({ rows }: { rows: JoinRequest[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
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

          {rows.map((r) => (
            <TableRow key={r.id} className="h-[88px] border-line hover:bg-surface-3/40">
              <TableCell className="ps-4 pe-4 text-sm text-ink">{r.playerName}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{JOIN_REQUEST_TYPE_LABEL[r.type]}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{r.sport}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{r.requestedAt}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{r.target}</TableCell>
              <TableCell className="ps-4 pe-4">
                <Badge
                  variant="outline"
                  className="h-7 rounded-full border-line-brand bg-transparent px-5 text-label-sm text-lime"
                >
                  {LEVEL_LABEL[r.level]}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
