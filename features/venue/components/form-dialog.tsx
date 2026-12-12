"use client"

import { useEffect } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Check } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Facility, Sport, Venue, VenueStatus } from "../types"

const sportOptions: Sport[] = [
  "كرة القدم",
  "كرة السلة",
  "كرة اليد",
  "التنس",
  "تنس الطاولة",
  "البادل",
]

const facilityOptions: Facility[] = [
  "مواقف سيارات",
  "غرف تغيير ملابس",
  "الإضاءة",
  "تأجير المعدات",
]

const statusOptions: { value: VenueStatus; label: string }[] = [
  { value: "active", label: "نشط" },
  { value: "paused", label: "موقوف" },
  { value: "pending", label: "في انتظار الموافقة" },
]

const schema = z.object({
  name: z.string().trim().min(1, "اسم الملعب مطلوب"),
  city: z.string().trim().min(1, "المدينة مطلوبة"),
  area: z.string().trim().min(1, "المنطقة مطلوبة"),
  workingHours: z.string().trim(),
  price: z
    .string()
    .min(1, "السعر مطلوب")
    .refine((v) => Number(v) > 0, "اكتب سعر صحيح"),
  address: z.string().trim(),
  ownerName: z.string().trim(),
  phone: z.string().trim(),
  sports: z.array(z.string()).min(1, "اختار رياضة واحدة على الأقل"),
  facilities: z.array(z.string()),
  status: z.enum(["active", "paused", "pending"]),
})

export type VenueFormValues = z.infer<typeof schema>

const emptyValues: VenueFormValues = {
  name: "",
  city: "",
  area: "",
  workingHours: "",
  price: "",
  address: "",
  ownerName: "",
  phone: "",
  sports: [],
  facilities: [],
  status: "pending",
}

function toValues(venue: Venue): VenueFormValues {
  return {
    name: venue.name,
    city: venue.city,
    area: venue.area,
    workingHours: venue.workingHours,
    price: String(venue.pricePerHour),
    address: venue.address,
    ownerName: venue.ownerName,
    phone: venue.phone,
    sports: venue.sports,
    facilities: venue.facilities,
    status: venue.status,
  }
}

type FormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  venue: Venue | null 
  onSubmit: (values: VenueFormValues) => void
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-label-sm text-danger">{message}</p>
}

function ChipGroup({
  options,
  value,
  onChange,
}: {
  options: string[]
  value: string[]
  onChange: (v: string[]) => void
}) {
  
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const selected = value.includes(opt)
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={selected}
            onClick={() =>
              onChange(
                selected ? value.filter((s) => s !== opt) : [...value, opt]
              )
            }
            className={cn(
              "inline-flex items-center gap-1 rounded-lg border px-3 py-1 text-label-md transition-colors",
              selected
                ? "border-line-brand bg-brand-subtle text-brand-bright"
                : "border-border bg-muted text-muted-foreground"
            )}
          >
            {selected && <Check className="size-3.5" />}
            {opt}
          </button>
        )
      })}
    </div>
  )
}

export function FormDialog({
  open,
  onOpenChange,
  venue,
  onSubmit,
}: FormDialogProps) {
  const isEdit = venue !== null

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<VenueFormValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (open) reset(venue ? toValues(venue) : emptyValues)
  }, [open, venue, reset])

  return (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent
      side="left"
      className="inset-y-4 left-4 h-auto w-full overflow-y-auto rounded-xl border sm:max-w-lg"
    >
      <SheetHeader className="border-b border-border">
        <SheetTitle className="text-heading-7">
          {isEdit ? "تعديل بيانات الملعب" : "إضافة ملعب جديد"}
        </SheetTitle>
      </SheetHeader>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 px-4 pb-6"
      >
        <div className="space-y-2">
              <Label htmlFor="name">اسم الملعب *</Label>
              <Input
                id="name"
                placeholder="اكتب اسم الملعب"
                aria-invalid={!!errors.name}
                {...register("name")}
              />
              <FieldError message={errors.name?.message} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">المدينة</Label>
                <Input
                  id="city"
                  placeholder="اكتب المدينة"
                  aria-invalid={!!errors.city}
                  {...register("city")}
                />
                <FieldError message={errors.city?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="area">المنطقة</Label>
                <Input
                  id="area"
                  placeholder="اكتب المنطقة"
                  aria-invalid={!!errors.area}
                  {...register("area")}
                />
                <FieldError message={errors.area?.message} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="workingHours">مواعيد العمل</Label>
                <Input
                  id="workingHours"
                  placeholder="من 10 ص الي 8 م"
                  {...register("workingHours")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">الأسعار (جنيه لكل ساعة)</Label>
                <Input
                  id="price"
                  type="number"
                  inputMode="numeric"
                  placeholder="اكتب السعر"
                  aria-invalid={!!errors.price}
                  {...register("price")}
                />
                <FieldError message={errors.price?.message} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">العنوان التفصيلي</Label>
              <Input
                id="address"
                placeholder="اكتب عنوان الملعب المحدد"
                {...register("address")}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ownerName">اسم المالك / المسؤول</Label>
                <Input id="ownerName" placeholder="يوسف هانى" {...register("ownerName")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">رقم التواصل</Label>
                <Input
                  id="phone"
                  inputMode="tel"
                  dir="ltr"
                  placeholder="01529768425"
                  className="text-end"
                  {...register("phone")}
                />
              </div>
            </div>

            {isEdit && (
              <div className="space-y-2">
                <Label>حالة الملعب</Label>
                <Controller
                  control={control}
                  name="status"
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-2">
                      {statusOptions.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          aria-pressed={field.value === o.value}
                          onClick={() => field.onChange(o.value)}
                          className={cn(
                            "rounded-lg border px-3 py-1 text-label-md transition-colors",
                            field.value === o.value
                              ? "border-line-brand bg-brand-subtle text-brand-bright"
                              : "border-border bg-muted text-muted-foreground"
                          )}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  )}
                />
              </div>
            )}

          <div className="space-y-2">
            <Label>الرياضات المتاحة</Label>
            <Controller
              control={control}
              name="sports"
              render={({ field }) => (
                <ChipGroup
                  options={sportOptions}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
              <FieldError message={errors.sports?.message} />
            </div>

            <div className="space-y-2">
              <Label>المرافق المتوفرة</Label>
              <Controller
                control={control}
                name="facilities"
                render={({ field }) => (
                  <ChipGroup
                    options={facilityOptions}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button type="submit">حفظ الملعب</Button>
              <Button
                type="button"
                variant="outline"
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