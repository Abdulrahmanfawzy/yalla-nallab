import type { Metadata } from "next"

import { BasicInfoForm } from "../../../../components/basic-info-form"
import { FormStepper } from "../../../../components/form-stepper"

export const metadata: Metadata = { title: "البيانات الأساسية | يلا نلعب" }

const steps = ["البيانات الأساسية", "الصور", "المواعيد والسعر", "المراجعة"]

export default function PitchBasicInfoPage() {
  return (
    <>
      {/* Dark section: stepper only, step 1 is active */}
      <section className="bg-background px-6 py-[68px] lg:ps-[24px]">
        <FormStepper steps={steps} current={1} className="max-w-[1004px]" />
      </section>

      <BasicInfoForm />
    </>
  )
}
