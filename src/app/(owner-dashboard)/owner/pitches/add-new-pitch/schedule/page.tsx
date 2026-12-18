import type { Metadata } from "next"

import { FormStepper } from "../../../../components/form-stepper"
import { ScheduleForm } from "../../../../components/schedule-form"

export const metadata: Metadata = { title: "المواعيد والأسعار | يلا نلعب" }

const steps = ["البيانات الأساسية", "الصور", "المواعيد والسعر", "المراجعة"]

// Figma frame (1440 wide): dark section 194px tall, light section 768px tall
export default function PitchSchedulePage() {
  return (
    <>
      {/* Dark section: stepper only (no page title on this step) */}
      <section className="bg-background px-6 py-[68px] lg:ps-[24px]">
        <FormStepper steps={steps} current={3} className="max-w-[1004px]" />
      </section>

      <ScheduleForm />
    </>
  )
}
