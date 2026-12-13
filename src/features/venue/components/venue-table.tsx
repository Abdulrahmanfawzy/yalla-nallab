"use client"
import { useState } from "react"
import { MapPin, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Venue } from "../types"
import { DetailsSheet } from "./details-sheet"
import { RowActions } from "./row-actions"
import { FormDialog } from "./form-dialog"
import { DeleteDialog } from "./delete-dialog"
import { toast } from "sonner"
import { deleteVenue, updateVenue } from "../actions"

type VenueTableProps = {
  venues: Venue[]
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export function VenueTable({ venues }: VenueTableProps) {
    const [selected, setSelected] = useState<Venue | null>(null)
    const [editing, setEditing] = useState<Venue | null>(null)
    const [deleting, setDeleting] = useState<Venue | null>(null)
  return (
    <>
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead>اسم الملعب</TableHead>
                <TableHead>الموقع</TableHead>
                <TableHead>السعر</TableHead>
                <TableHead>الرياضات المتاحة</TableHead>
                <TableHead>التقييم</TableHead>
                <TableHead>تاريخ الإضافة</TableHead>
                <TableHead>عدد الحجوزات</TableHead>
                <TableHead>الإجراءات</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {venues.map((venue) => (
                <TableRow key={venue.id}>
                    <TableCell className="font-medium">{venue.name}</TableCell>

                    <TableCell>
                    <div className="flex items-start gap-1.5">
                        <MapPin className="mt-0.5 size-3.5 text-brand-bright" />
                        <div>
                        <p className="text-label-md">{venue.city}</p>
                        <p className="text-label-sm text-muted-foreground">
                            {venue.area}
                        </p>
                        </div>
                    </div>
                    </TableCell>

                    <TableCell>
                    <p className="text-label-md">
                        {venue.pricePerHour.toLocaleString("ar-EG")} جنيه/
                    </p>
                    <p className="text-label-sm text-muted-foreground">الساعة</p>
                    </TableCell>

                    <TableCell>
                    <div className="flex flex-wrap gap-1.5">
                        {venue.sports.map((sport) => (
                        <Badge key={sport} variant="outline">
                            {sport}
                        </Badge>
                        ))}
                    </div>
                    </TableCell>

                    <TableCell>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-muted px-2 py-1 text-label-md">
                        <Star className="size-3.5 fill-lime text-lime" />
                        {venue.rating.toFixed(1)}
                    </span>
                    </TableCell>

                    <TableCell className="text-label-md">
                    {formatDate(venue.createdAt)}
                    </TableCell>

                    <TableCell className="text-label-md text-brand-bright">
                    {venue.bookingsCount.toLocaleString("ar-EG")} حجزاً
                    </TableCell>

                    <TableCell>
                        <RowActions 
                            onView={() => setSelected(venue)}
                            onEdit={() => setEditing(venue)} 
                            onDelete={() => setDeleting(venue)}
                        />
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
        <DetailsSheet
            venue={selected}
            onOpenChange={(open) => {
                if (!open) setSelected(null)
            }}
        />
        <FormDialog
            open={editing !== null}
            venue={editing}
            onOpenChange={(open) => {
                if (!open) setEditing(null)
            }}
            onSubmit={async (values) => {
                if (!editing) return
                await updateVenue(editing.id, values)
                toast.success("تم حفظ تعديلات الملعب")
                setEditing(null)
            }}
        />
        <DeleteDialog
            venue={deleting}
            onOpenChange={(open) => {
                if (!open) setDeleting(null)
            }}
            onConfirm={async (v) => {
                await deleteVenue(v.id)
                toast.success(`تم حذف ${v.name}`)
                setDeleting(null)
            }}
        />
    </>
  )
}