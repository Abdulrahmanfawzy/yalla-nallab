"use client"

import { useState, type ReactNode } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { clubInfoSchema, type ClubInfoValues } from "../schemas/club-info-schema"
import type { WorkingDay } from "../types"
import { WorkingHours } from "./working-hours"
import { updateOwnerProfileAction } from "../actions/profile.actions"

type ClubInfoFormProps = {
  defaultValues: ClubInfoValues
  workingDays: WorkingDay[]
owner: {
    username: string
    bio: string | null
  }
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor} className="text-base font-medium text-ink-soft lg:text-base">
        {label}
      </Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

export function ClubInfoForm({owner, defaultValues, workingDays }: ClubInfoFormProps) {
  const [serverError, setServerError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")
 
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isDirty,isSubmitting },
  } = useForm<ClubInfoValues>({
    mode: "onChange",
    resolver: zodResolver(clubInfoSchema),
    defaultValues,
  })

    async function onSubmit(values: ClubInfoValues) {
    setServerError("")
    setSuccessMessage("")

    try {
      await updateOwnerProfileAction({
        name: values.name,
        username: owner.username,
        bio: owner.bio,
        address_line: values.address,
        area_id: 28,
      })

      reset(values)
      setSuccessMessage("تم تحديث البيانات بنجاح")
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "حدث خطأ أثناء تحديث البيانات"
      )
    }
  }
  return (
    <section className="rounded-[14px] border border-line-strong bg-card px-6 py-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-8"
      >
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-bold text-ink">معلومات عن النادي أو الملعب</h3>
          <p className="text-base font-medium text-ink-soft">
            حدّث المعلومات التي يراها المستخدمون
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          <Field label="اسم النادي أو الملعب" htmlFor="name" error={errors.name?.message}>
            <Input
              id="name"
              placeholder="اكتب اسم النادي أو الملعب"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
          </Field>

          <Field label="رقم التليفون" htmlFor="phone" error={errors.phone?.message}>
            <Input
              id="phone"
              type="tel"
              inputMode="numeric"
              placeholder="اكتب رقم تليفونك"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
          </Field>

          <Field label="البريد الإلكتروني" htmlFor="email" error={errors.email?.message}>
            <Input
              id="email"
              type="email"
              placeholder="اكتب بريدك الإلكتروني"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
          </Field>

          <Field label="العنوان" htmlFor="address" error={errors.address?.message}>
            <Input
              id="address"
              placeholder="اكتب العنوان"
              aria-invalid={!!errors.address}
              {...register("address")}
            />
          </Field>

          <Field label="واتساب" htmlFor="whatsapp" error={errors.whatsapp?.message}>
            <Input
              id="whatsapp"
              dir="ltr"
              placeholder="wa.me/20100xxxxxxx"
              aria-invalid={!!errors.whatsapp}
              className="text-end"
              {...register("whatsapp")}
            />
          </Field>
        </div>

        <WorkingHours days={workingDays} />
            {serverError && (
  <p className="text-sm text-destructive">{serverError}</p>
)}

{successMessage && (
  <p className="text-sm text-success">{successMessage}</p>
)}
        <div className="flex justify-end">
         <button
  type="submit"
  disabled={!isValid || !isDirty || isSubmitting}
  className="h-12 w-41.25 rounded-[14px] bg-primary text-base font-semibold text-ink transition-colors hover:bg-brand-hover disabled:pointer-events-none disabled:bg-surface-3 disabled:text-ink-faint"
>
  {isSubmitting ? "جاري الحفظ..." : "حفظ التعديلات"}
</button>
        </div>
      </form>
    </section>
  )
}