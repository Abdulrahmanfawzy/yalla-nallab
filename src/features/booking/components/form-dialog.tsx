"use client"

import { useEffect } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { PanelHeader, formPanelClass } from "./panel"
import {
  durationOptions,
  formatDuration,
  paymentMethodLabels,
  type Booking,
  type BookingFormValues,
} from "../types"

const schema = z.object({
  venueName: z.string().trim().min(1, "اسم الملعب مطلوب"),
  durationMinutes: z.string().min(1, "اختار مدة الحجز"),
  startTime: z.string().min(1, "وقت البداية مطلوب"),
  paymentMethod: z.enum(["card", "instapay", "cash"]),
  amount: z
    .string()
    .min(1, "القيمة مطلوبة")
    .refine((v) => Number(v) > 0, "اكتب قيمة صحيحة"),
})

const durationItems = durationOptions.map((m) => ({
  value: String(m),
  label: formatDuration(m),
}))

const paymentItems = Object.entries(paymentMethodLabels).map(
  ([value, label]) => ({ value, label })
)

function toValues(b: Booking): BookingFormValues {
  return {
    venueName: b.venueName,
    durationMinutes: String(b.durationMinutes),
    startTime: b.startAt.slice(11, 16),
    paymentMethod: b.paymentMethod,
    amount: String(b.amount),
  }
}

const emptyValues: BookingFormValues = {
  venueName: "",
  durationMinutes: "",
  startTime: "",
  paymentMethod: "card",
  amount: "",
}

type FormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  booking: Booking | null
  onSubmit: (values: BookingFormValues) => void
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-label-sm text-danger">{message}</p>
}

function SelectField({
  value,
  onChange,
  items,
}: {
  value: string
  onChange: (v: string) => void
  items: { value: string; label: string }[]
}) {
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(v) => onChange(v ? String(v) : "")}
    >
      <SelectTrigger className="h-10 w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {items.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function FormDialog({
  open,
  onOpenChange,
  booking,
  onSubmit,
}: FormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (open) reset(booking ? toValues(booking) : emptyValues)
  }, [open, booking, reset])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className={formPanelClass}
      >
        <PanelHeader title="تعديل بيانات الحجز" />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="venueName">اسم الملعب *</Label>
            <Input
              id="venueName"
              aria-invalid={!!errors.venueName}
              {...register("venueName")}
            />
            <FieldError message={errors.venueName?.message} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>مدة الحجز</Label>
              <Controller
                control={control}
                name="durationMinutes"
                render={({ field }) => (
                  <SelectField
                    value={field.value}
                    onChange={field.onChange}
                    items={durationItems}
                  />
                )}
              />
              <FieldError message={errors.durationMinutes?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="startTime">وقت البداية</Label>
              <Input
                id="startTime"
                type="time"
                aria-invalid={!!errors.startTime}
                {...register("startTime")}
              />
              <FieldError message={errors.startTime?.message} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>طريقة الدفع</Label>
              <Controller
                control={control}
                name="paymentMethod"
                render={({ field }) => (
                  <SelectField
                    value={field.value}
                    onChange={field.onChange}
                    items={paymentItems}
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">قيمة الحجز (جنيه)</Label>
              <Input
                id="amount"
                type="number"
                inputMode="numeric"
                aria-invalid={!!errors.amount}
                {...register("amount")}
              />
              <FieldError message={errors.amount?.message} />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit">حفظ التغييرات</Button>
            <Button
              type="button"
              variant="link"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}