"use client"

import { useEffect, useRef } from "react"
import { Upload } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import {
  sportKindLabels,
  type Sport,
  type SportFormValues,
  type SportKind,
} from "../types"
import { PanelHeader, formPanelClass } from "./panel"
import { Check, MapPin } from "lucide-react"

const schema = z
  .object({
    name: z.string().trim().min(1, "اسم الرياضة مطلوب"),
    description: z.string().trim(),
    minPlayers: z
      .string()
      .min(1, "مطلوب")
      .refine((v) => Number(v) > 0, "اكتب رقم صحيح"),
    maxPlayers: z
      .string()
      .min(1, "مطلوب")
      .refine((v) => Number(v) > 0, "اكتب رقم صحيح"),
    kind: z.enum(["team", "individual"]),
    image: z.string().trim(),
  })
  .refine((v) => Number(v.maxPlayers) >= Number(v.minPlayers), {
    path: ["maxPlayers"],
    message: "الأقصى لازم يكون أكبر من أو يساوي الأدنى",
  })

const emptyValues: SportFormValues = {
  name: "",
  description: "",
  minPlayers: "",
  maxPlayers: "",
  kind: "team",
  image: "",
}

function toValues(s: Sport): SportFormValues {
  return {
    name: s.name,
    description: s.description,
    minPlayers: String(s.minPlayers),
    maxPlayers: String(s.maxPlayers),
    kind: s.kind,
    image: s.image,
  }
}

type FormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  sport: Sport | null 
  onSubmit: (values: SportFormValues) => void
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-label-sm text-danger">{message}</p>
}
const MAX_SIZE = 2 * 1024 * 1024 

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

export function FormDialog({
  open,
  onOpenChange,
  sport,
  onSubmit,
}: FormDialogProps) {
    const fileRef = useRef<HTMLInputElement>(null)
  const isEdit = sport !== null

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm<SportFormValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyValues,
  })
  const image = watch("image")
  async function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = "" 
    if (!file) return
    if (!file.type.startsWith("image/")) {
        setError("image", { message: "اختار ملف صورة فقط" })
        return
    }
    if (file.size > MAX_SIZE) {
        setError("image", { message: "حجم الصورة لازم يكون أقل من 2 ميجا" })
        return
    }
    setValue("image", await readFile(file), { shouldValidate: true })
    }
  useEffect(() => {
    if (open) reset(sport ? toValues(sport) : emptyValues)
  }, [open, sport, reset])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className={formPanelClass}
      >
        <PanelHeader title={isEdit ? "تعديل الرياضة" : "إضافة رياضة جديد"} />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">اسم الرياضة *</Label>
            <div className="flow flow-col border-[0.8px]  border-surface-4 bg-surface rounded-[12px]">
                <Input
                id="name"
                placeholder="مثال: كرة القدم، كرة السلة..."
                aria-invalid={!!errors.name}
                {...register("name")}
                />
                <FieldError message={errors.name?.message}/>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">وصف مختصر</Label>
            <div className="flow flow-col border-[0.8px]  border-surface-4 bg-surface rounded-[12px]">
                <Input
                id="description"
                placeholder="اكتب نبذة موجزة عن الرياضة"
                {...register("description")}
                />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maxPlayers">عدد اللاعبين الأقصى</Label>
              <div className="flow flow-col border-[0.8px]  border-surface-4 bg-surface rounded-[12px]">
                <Input
                    id="maxPlayers"
                    type="number"
                    inputMode="numeric"
                    aria-invalid={!!errors.maxPlayers}
                    placeholder="11"
                    {...register("maxPlayers")}
                />
                <FieldError message={errors.maxPlayers?.message} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="minPlayers">عدد اللاعبين الأدنى</Label>
              <div className="flow flow-col border-[0.8px]  border-surface-4 bg-surface rounded-[12px]">
                <Input
                    id="minPlayers"
                    type="number"
                    inputMode="numeric"
                    aria-invalid={!!errors.minPlayers}
                    placeholder="5"
                    {...register("minPlayers")}
                />
                <FieldError message={errors.minPlayers?.message} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>نوع الرياضة</Label>
            <Controller
              control={control}
              name="kind"
              render={({ field }) => (
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(sportKindLabels) as SportKind[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={field.value === k}
                      onClick={() => field.onChange(k)}
                      className={cn(
                        "rounded-lg border px-3 py-1 text-label-md transition-colors ",
                        field.value === k
                          ? "border-line-brand bg-brand-hover text-brand-bright inline-flex items-center gap-2 rounded-lg border px-3 py-1 text-label-md transition-colors "
                          : "text-muted-foreground flow flow-col border-[0.8px]  border-surface-4 bg-surface rounded-[12px]"
                      )}
                    >
                        {field.value === k && <Check className="size-4" />}
                      {sportKindLabels[k]}
                    </button>
                  ))}
                </div>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">صورة الرياضة</Label>

            <Input
                id="image"
                dir="rtl"
                placeholder="/images/sports/football.jpg"
                value={image.startsWith("data:") ? "صورة مرفوعة من الجهاز" : image}
                readOnly={image.startsWith("data:")}
                onChange={(e) => setValue("image", e.target.value)}
            />

            <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onPickFile}
            />

            <div className="flex gap-2">
                <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileRef.current?.click()}
                >
                <Upload />
                رفع صورة من الجهاز
                </Button>
                {image && (
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setValue("image", "")}
                >
                    إزالة الصورة
                </Button>
                )}
            </div>

            <FieldError message={errors.image?.message} />

            {image && (
                <img
                src={image}
                alt="معاينة"
                className="h-32 w-full rounded-lg object-cover"
                />
            )}
            </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit">حفظ الرياضة</Button>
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