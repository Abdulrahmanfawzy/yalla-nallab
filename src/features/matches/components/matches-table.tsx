
"use client"

import { useState } from "react"
import { EllipsisVertical, Eye, MapPin, Pencil, XCircle } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { LEVEL_LABEL, getMatchDetails } from "../data"
import type { Match } from "../types"
import { MatchDetailsSheet } from "./match-details-sheet"
import { EditMatchDialog } from "./edit-match-dialog"
import { DeleteMatchDialog } from "./delete-match-dialog"

const HEADERS = ["رقم المباراة", "الفريق / المباراة", "الملعب", "تاريخ المباراة", "الموقع", "مستوى اللاعب", "الرياضة", "الإجراءات"]

export function MatchesTable({ rows }: { rows: Match[] }) {
  // open منفصل عن selectedId عشان لما نقفل الـ Drawer المحتوى يفضل ظاهر لحد ما أنيميشن القفل يخلص
  const [open, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const openDetails = (id: string) => {
    setSelectedId(id)
    setOpen(true)
  }

  const [editOpen, setEditOpen] = useState(false)
const [editId, setEditId] = useState<string | null>(null)

const openEdit = (id: string) => {
  setEditId(id)
  setEditOpen(true)
}

const [deleteOpen, setDeleteOpen] = useState(false)
const [deleteId, setDeleteId] = useState<string | null>(null)

const openDelete = (id: string) => {
  setDeleteId(id)
  setDeleteOpen(true)
}

  return (
    <>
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

          {rows.map((m) => (
            <TableRow key={m.id} className="h-[88px] border-line hover:bg-surface-3/40">
              <TableCell className="ps-4 pe-4 text-sm text-brand-bright">{m.id}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{m.teamOrMatch}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{m.venue}</TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{m.date}</TableCell>
              <TableCell className="ps-4 pe-4">
                <div className="flex items-start gap-1.5">
                  <MapPin className="mt-0.5 size-3.5 text-brand-bright" />
                  <div className="text-sm leading-5">
                    <p className="text-ink">{m.city}</p>
                    <p className="text-ink-soft">{m.district}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="ps-4 pe-4">
                <Badge variant="outline" className="h-7 rounded-full border-line-brand bg-transparent px-5 text-label-sm text-lime">
                  {LEVEL_LABEL[m.level]}
                </Badge>
              </TableCell>
              <TableCell className="ps-4 pe-4 text-sm text-ink">{m.sport}</TableCell>
              <TableCell className="ps-4 pe-4">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="الإجراءات"
                    className="inline-flex size-9 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-surface-3/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
                  >
                    <EllipsisVertical className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    sideOffset={4}
                    className="min-w-[240px] gap-1 border border-white/5 bg-[#121B19] p-2 text-ink shadow-lg shadow-black/50"
                  >
                  
                    <DropdownMenuItem
  onClick={() => openDetails(m.id)}
  className="flex cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-ink outline-none transition-colors hover:bg-surface-3/60 focus:bg-surface-3/60 focus:text-ink data-[highlighted]:bg-surface-3/60 data-[highlighted]:text-ink"
>
  <Eye className="size-4 text-lime" />
  عرض التفاصيل
</DropdownMenuItem>

<DropdownMenuItem
  onClick={() => openEdit(m.id)}
  className="flex cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-ink outline-none transition-colors hover:bg-surface-3/60 focus:bg-surface-3/60 focus:text-ink data-[highlighted]:bg-surface-3/60 data-[highlighted]:text-ink"
>
  <Pencil className="size-4 text-lime" />
  تعديل البيانات
</DropdownMenuItem>

<DropdownMenuItem  onClick={() => openDelete(m.id)} className="flex cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-ink outline-none transition-colors hover:bg-surface-3/60 focus:bg-surface-3/60 focus:text-ink data-[highlighted]:bg-surface-3/60 data-[highlighted]:text-ink">
  <XCircle className="size-4 text-red-500" />
  حذف المباراة
</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>

    <MatchDetailsSheet
      open={open}
      onOpenChange={setOpen}
      details={selectedId ? getMatchDetails(selectedId) : undefined}
    />
    <EditMatchDialog
      open={editOpen}
      onOpenChange={setEditOpen}
      match={rows.find((r) => r.id === editId)}
    />

<DeleteMatchDialog
  open={deleteOpen}
  onOpenChange={setDeleteOpen}
  match={rows.find((r) => r.id === deleteId)}
/>
    </>
  )
}