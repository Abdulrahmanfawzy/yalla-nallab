"use client"

import type { ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  CITY_OPTIONS,
  PITCH_SIZE_OPTIONS,
  SERVICE_OPTIONS,
  SPORT_OPTIONS,
} from "@/features/pitches/constants/basic-info-options"
import {
  basicInfoSchema,
  type BasicInfoValues,
} from "@/features/pitches/schemas/basic-info-schema"
import { Select } from "@/features/users/components/users-select"
import { cn } from "@/lib/utils"

// TODO: replace with the values the owner already entered (from the API or the form store).
// These match the summary shown on the review page.
const DEFAULT_VALUES: BasicInfoValues = {
  name: "ملعب النجوم",
  sportType: "football",
  pitchSize: "5x5",
  city: "alexandria",
  address: "",
  description: "",
  services: [],
}

// Same input look as the Select trigger (Figma: 44px tall, radius 14, "Sec Bg" fill, 1px stroke)
const inputClassName =
  "h-11 rounded-[14px] border-line-strong bg-surface-3 px-4 text-sm text-ink placeholder:text-ink-muted focus-visible:border-line-brand focus-visible:ring-0 aria-invalid:border-danger dark:bg-surface-3"

type FieldProps = {
  label: string
  htmlFor?: string
  error?: string
  className?: string
  children: ReactNode
}

// Label on top, control, then a reserved line so the layout doesn't jump when an error shows up
function Field({ label, htmlFor, error, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={htmlFor} className="text-sm leading-6 text-ink-soft">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      <p role="alert" className="min-h-[18px] pt-1 text-xs text-danger">
        {error}
      </p>
    </div>
  )
}

export function BasicInfoForm() {
  const router = useRouter()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BasicInfoValues>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: DEFAULT_VALUES,
  })

  function onSubmit(values: BasicInfoValues) {
    // TODO: save the values (API call or shared form state) before going back to the review page
    console.log(values)
    router.push("/owner/pitches/add-new-pitch")
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-1 flex-col bg-surface px-4 pt-10 pb-[42px] lg:px-4"
    >
      <div className="w-full max-w-[1056px]">
        <h2 className="text-lg leading-6 font-semibold text-ink">البيانات الأساسية</h2>

        {/* Row 1 and 2: name + size on the start side, sport + city on the end side */}
        <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-2 lg:grid-cols-2">
          <Field label="اسم الملعب" htmlFor="pitch-name" error={errors.name?.message}>
            <Input
              id="pitch-name"
              placeholder="اكتب اسم الملعب"
              aria-invalid={!!errors.name}
              className={inputClassName}
              {...register("name")}
            />
          </Field>

          <Field label="نوع الرياضة" error={errors.sportType?.message}>
            <Controller
              control={control}
              name="sportType"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  options={SPORT_OPTIONS}
                  ariaLabel="نوع الرياضة"
                />
              )}
            />
          </Field>

          <Field label="حجم الملعب" error={errors.pitchSize?.message}>
            <Controller
              control={control}
              name="pitchSize"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  options={PITCH_SIZE_OPTIONS}
                  ariaLabel="حجم الملعب"
                />
              )}
            />
          </Field>

          <Field label="المدينة" error={errors.city?.message}>
            <Controller
              control={control}
              name="city"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  options={CITY_OPTIONS}
                  ariaLabel="المدينة"
                />
              )}
            />
          </Field>
        </div>

        {/* Full width fields */}
        <div className="mt-6 flex flex-col gap-2">
          <Field label="العنوان بالتفصيل" htmlFor="pitch-address" error={errors.address?.message}>
            <Input
              id="pitch-address"
              placeholder="مثال: شارع الجمهورية، بجوار مسجد النور"
              aria-invalid={!!errors.address}
              className={inputClassName}
              {...register("address")}
            />
          </Field>

          <Field label="وصف الملعب" htmlFor="pitch-description" error={errors.description?.message}>
            <Input
              id="pitch-description"
              placeholder="اكتب وصف مختصر عن الملعب"
              aria-invalid={!!errors.description}
              className={inputClassName}
              {...register("description")}
            />
          </Field>
        </div>

        {/* Available services: toggle chips (same look as the working days chips) */}
        <div className="mt-6">
          <p className="text-sm leading-6 text-ink-soft">الخدمات المتاحة</p>

          <Controller
            control={control}
            name="services"
            render={({ field }) => (
              <div className="mt-3 flex flex-wrap gap-[10px]">
                {SERVICE_OPTIONS.map((service) => {
                  const selected = field.value.includes(service.value)

                  return (
                    <button
                      key={service.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        field.onChange(
                          selected
                            ? field.value.filter((value) => value !== service.value)
                            : [...field.value, service.value]
                        )
                      }
                      className={cn(
                        "h-[42px] w-[120px] rounded-[16px] border text-[13px] text-ink-strong outline-hidden transition-colors focus-visible:border-line-brand",
                        selected ? "border-brand/80 bg-brand/30" : "border-line-strong bg-surface-3"
                      )}
                    >
                      {service.label}
                    </button>
                  )
                })}
              </div>
            )}
          />
        </div>

        {/* Action: only "next" on this step (Figma). It goes back to the review page like the schedule step. */}
        <div className="mt-[60px] flex justify-end">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-[200px] gap-2 rounded-[14px] p-[10px] text-base font-semibold text-ink hover:bg-brand-hover"
          >
            التالي
          </Button>
        </div>
      </div>
    </form>
  )
}
