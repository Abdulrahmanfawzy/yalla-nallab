import { getCourtFilters, getGovernorates } from "@/features/pitches/api"
import { AddPitchWizard } from "@/features/pitches/components/add-pitch/add-pitch-wizard"

export default async function NewPitchPage() {
  const [filters, governorates] = await Promise.allSettled([getCourtFilters(), getGovernorates()])

  if (filters.status === "rejected" || governorates.status === "rejected") {
    const reason = filters.status === "rejected" ? filters.reason : (governorates as PromiseRejectedResult).reason
    return (
      <p className="py-16 text-center text-muted-foreground">
        {reason instanceof Error ? reason.message : "تعذر تحميل بيانات الملعب"}
      </p>
    )
  }

  return (
    <AddPitchWizard filters={filters.value} governorates={governorates.value} />
  )
}
