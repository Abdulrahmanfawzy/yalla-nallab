import type { Metadata } from "next"

import { FormStepper } from "../../../../components/form-stepper"
import { ImagesForm } from "../../../../components/images-form"

export const metadata: Metadata = { title: "صور الملعب | يلا نلعب" }

const steps = ["البيانات الأساسية", "الصور", "المواعيد والسعر", "المراجعة"]

export default function PitchImagesPage() {
  return (
    <>
      {/* Dark section: stepper only, step 2 is active */}
      <section className="bg-background px-6 py-[68px] lg:ps-[24px]">
        <FormStepper steps={steps} current={2} className="max-w-[1004px]" />
      </section>

      <ImagesForm />
    </>
  )
}
