"use client"

import type { Amenity, City, CourtFilters, Governorate } from "../../types"
import { Chip, Field, controlClass } from "./fields"
import type { Draft } from "./draft"

type Props = {
  draft: Draft
  patch: (p: Partial<Draft>) => void
  filters: CourtFilters
  governorates: Governorate[]
  cities: City[]
  citiesLoading: boolean
  onGovernorate: (id: string) => void
}

export const amenityName = (a: Amenity) => a.name_ar ?? a.name ?? ""

export function StepBasic({ draft, patch, filters, governorates, cities, citiesLoading, onGovernorate }: Props) {
  const formats = filters.sports.find((s) => String(s.id) === draft.sportId)?.formats ?? []
  const toggleAmenity = (id: number) =>
    patch({ amenityIds: draft.amenityIds.includes(id) ? draft.amenityIds.filter((x) => x !== id) : [...draft.amenityIds, id] })

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-label-lg font-semibold">البيانات الأساسية</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="اسم الملعب">
          <input className={controlClass} value={draft.name} onChange={(e) => patch({ name: e.target.value })} />
        </Field>
        <Field label="نوع الرياضة">
          <select
            className={controlClass}
            value={draft.sportId}
            onChange={(e) => patch({ sportId: e.target.value, formatId: "" })}
          >
            <option value="">اختر الرياضة</option>
            {filters.sports.map((s) => (
              <option key={s.id} value={s.id}>{s.name_ar}</option>
            ))}
          </select>
        </Field>

        <Field label="حجم الملعب">
          <select
            className={controlClass}
            value={draft.formatId}
            disabled={!draft.sportId}
            onChange={(e) => patch({ formatId: e.target.value })}
          >
            <option value="">{draft.sportId ? "اختر الحجم" : "اختر الرياضة أولاً"}</option>
            {formats.map((f) => (
              <option key={f.id} value={f.id}>{f.name_ar}</option>
            ))}
          </select>
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="المحافظة">
            <select className={controlClass} value={draft.governorateId} onChange={(e) => onGovernorate(e.target.value)}>
              <option value="">اختر</option>
              {governorates.map((g) => (
                <option key={g.id} value={g.id}>{g.name_ar}</option>
              ))}
            </select>
          </Field>
          <Field label="المدينة">
            <select
              className={controlClass}
              value={draft.cityId}
              disabled={!draft.governorateId || citiesLoading}
              onChange={(e) => patch({ cityId: e.target.value })}
            >
              <option value="">{citiesLoading ? "جاري التحميل..." : "اختر"}</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>{c.name_ar}</option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      <Field label="العنوان بالتفصيل">
        <input className={controlClass} value={draft.address} onChange={(e) => patch({ address: e.target.value })} />
      </Field>
      <Field label="وصف الملعب">
        <textarea
          rows={3}
          className={`${controlClass} h-auto py-3`}
          value={draft.description}
          onChange={(e) => patch({ description: e.target.value })}
        />
      </Field>

      {(filters.amenities?.length ?? 0) > 0 && (
        <div className="flex flex-col gap-3">
          <span className="text-label-sm text-muted-foreground">الخدمات المتاحة</span>
          <div className="flex flex-wrap gap-3">
            {filters.amenities!.map((a) => (
              <Chip key={a.id} active={draft.amenityIds.includes(a.id)} onClick={() => toggleAmenity(a.id)}>
                {amenityName(a)}
              </Chip>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
