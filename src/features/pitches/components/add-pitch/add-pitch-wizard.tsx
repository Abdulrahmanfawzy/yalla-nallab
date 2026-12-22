"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Check } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { fetchCities } from "../../actions"
import type { City, CourtFilters, Governorate } from "../../types"
import { buildFormData, daysLabel, emptyDraft, hourLabel, validateStep, type Draft } from "./draft"
import { StepBasic } from "./step-basic"
import { StepImages } from "./step-images"
import { StepReview } from "./step-review"
import { StepSchedule } from "./step-schedule"

const STEPS = ["البيانات الأساسية", "الصور", "المواعيد والسعر", "المراجعة"]

function Stepper({ step }: { step: number }) {
  return (
    <ol className="mx-auto flex max-w-4xl items-start">
      {STEPS.map((label, i) => {
        const n = i + 1
        const done = n < step
        const active = n === step
        return (
          <li key={label} className="flex flex-1 items-start last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border text-label-sm",
                  active && "border-lime bg-lime text-ink-strong",
                  done && "border-brand bg-brand text-ink-strong",
                  !active && !done && "border-surface-4 bg-surface-3 text-muted-foreground"
                )}
              >
                {done ? <Check className="size-4" /> : n}
              </span>
              <span className="text-center text-[10px] text-muted-foreground sm:text-label-xs">{label}</span>
            </div>
            {i < STEPS.length - 1 && <span className={cn("mt-4 h-px flex-1", done ? "bg-brand" : "bg-surface-4")} />}
          </li>
        )
      })}
    </ol>
  )
}

export function AddPitchWizard({ filters, governorates }: { filters: CourtFilters; governorates: Governorate[] }) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [cities, setCities] = useState<City[]>([])
  const [citiesLoading, setCitiesLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const patch = (p: Partial<Draft>) => {
    setError(null)
    setDraft((d) => ({ ...d, ...p }))
  }

  async function onGovernorate(id: string) {
    patch({ governorateId: id, cityId: "" })
    setCities([])
    if (!id) return
    setCitiesLoading(true)
    setCities(await fetchCities(Number(id)))
    setCitiesLoading(false)
  }

  function next() {
    const err = validateStep(step, draft)
    if (err) return setError(err)
    setStep((s) => s + 1)
  }

  async function submit() {
    for (const s of [1, 2, 3]) {
      const err = validateStep(s, draft)
      if (err) {
        setStep(s)
        return setError(err)
      }
    }
    setSubmitting(true)
    try {
      const res = await fetch("/owner/courts", { method: "POST", body: buildFormData(draft) })
      const body = await res.json().catch(() => null)
      if (!res.ok || !body?.success) {
        const first = body?.errors ? (Object.values(body.errors).flat()[0] as string | undefined) : undefined
        throw new Error(first ?? body?.message ?? "تعذر إرسال الملعب")
      }
      toast.success("تم إرسال الملعب للمراجعة")
      router.push("/owner/pitches")
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "تعذر إرسال الملعب")
      setSubmitting(false)
    }
  }

  const sport = filters.sports.find((s) => String(s.id) === draft.sportId)
  const format = sport?.formats.find((f) => String(f.id) === draft.formatId)
  const gov = governorates.find((g) => String(g.id) === draft.governorateId)

  const basic = [draft.name, sport?.name_ar, format?.name_ar, gov?.name_ar].filter(Boolean).join(" · ")
  const schedule = [
    daysLabel(draft.workingDays),
    draft.opensAt && draft.closesAt ? `${hourLabel(draft.opensAt)} إلى ${hourLabel(draft.closesAt)}` : null,
    `${draft.price || 0} ج / ساعة`,
    draft.peakHour && draft.peakPrice ? `الذروة ${hourLabel(draft.peakHour)}: ${draft.peakPrice} ج` : null,
  ].filter(Boolean).join(" · ")

  return (
    <div className="flex min-h-full flex-col">
      <div className="px-4 py-5 lg:px-12 lg:py-8">
        {step === 4 && <h1 className="mb-6 text-label-lg font-semibold">إضافة ملعب جديد</h1>}
        <Stepper step={step} />
      </div>

      <div className="flex flex-1 flex-col gap-8 bg-surface px-4 py-6 lg:px-12 lg:py-10">
        {step === 1 && (
          <StepBasic
            draft={draft} patch={patch} filters={filters} governorates={governorates}
            cities={cities} citiesLoading={citiesLoading} onGovernorate={onGovernorate}
          />
        )}
        {step === 2 && <StepImages draft={draft} patch={patch} />}
        {step === 3 && <StepSchedule draft={draft} patch={patch} />}
        {step === 4 && (
          <StepReview
            basic={basic}
            images={`${draft.images.length} صور`}
            schedule={schedule}
            onEdit={(s) => { setError(null); setStep(s) }}
          />
        )}

        {error && <p role="alert" className="text-label-sm text-red-400">{error}</p>}

        <div className="mt-auto flex items-center justify-between pt-4">
          <Button
            type="button" variant="outline" disabled={step === 1 || submitting}
            onClick={() => { setError(null); setStep((s) => s - 1) }}
            className={cn("h-12 rounded-[14px] px-6 sm:px-10", step === 1 && "invisible")}
          >
            السابق
          </Button>
          {step < 4 ? (
            <Button type="button" onClick={next} className="h-12 rounded-[14px] bg-brand px-6 sm:px-10 text-ink-strong hover:bg-brand/90">
              التالي
            </Button>
          ) : (
            <Button type="button" disabled={submitting} onClick={submit} className="h-12 rounded-[14px] bg-brand px-6 sm:px-10 text-ink-strong hover:bg-brand/90">
              {submitting ? "جاري الإرسال..." : "إرسال للمراجعة"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
