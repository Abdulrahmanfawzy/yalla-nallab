import type { Metadata } from "next";

import { Button } from "@/components/ui/button";

import { FormStepper } from "../../../components/form-stepper";
import { ReviewSectionCard } from "../../../components/review-section-card";

export const metadata: Metadata = { title: "إضافة ملعب جديد | يلا نلعب" };

const steps = ["البيانات الأساسية", "الصور", "المواعيد والسعر", "المراجعة"];

const sections = [
  {
    title: "البيانات الأساسية",
    summary: "ملعب النجوم · كرة قدم · 5×5 · الإسكندرية",
    href: "/owner/pitches/add-new-pitch/basic-info",
  },
  { title: "الصور", summary: "4 صور" },
  {
    title: "المواعيد والسعر",
    summary: "السبت إلى الخميس · 4 م إلى 12 ص · 200 ج / ساعة",
    href: "/owner/pitches/add-new-pitch/schedule",
  },
];

export default function NewPitchPage() {
  return (
    <>
      {/* stepper and title */}
      <section className="bg-background px-6 pt-[41px] pb-[52px] lg:ps-[70px]">
        <h2 className="text-xl leading-[31px] font-semibold text-ink-strong">
          إضافة ملعب جديد
        </h2>

        <FormStepper
          steps={steps}
          current={4}
          className="mt-[34px] max-w-[1004px] lg:-ms-[5px]"
        />
      </section>

      {/* light section */}
      <div className="flex flex-1 flex-col bg-surface px-6 pt-[45px] pb-[42px] lg:ps-[25px] lg:pe-[53px]">
        <div className="flex flex-col gap-[51px]">
          <div className="flex flex-col gap-[69px]">
            {sections.map((section) => (
              <ReviewSectionCard key={section.title} {...section} />
            ))}
          </div>

          <p className="flex h-[95px] items-center rounded-[16px] border border-notice/40 bg-notice/12 ps-[33px] text-base text-notice">
            بعد الإرسال، الإدارة هتراجع الملعب قبل ما يظهر للاعبين.
          </p>
        </div>

        <div className="mt-[47px] flex flex-wrap items-center justify-between gap-4 lg:ps-[26px] lg:pe-[37px]">
          <Button
            variant="secondary"
            className="h-12 w-[200px] gap-2 rounded-[14px] border-[#254C40] p-[10px] text-base font-semibold text-ink hover:bg-brand-hover"
          >
            السابق
          </Button>
          <Button className="h-12 w-[200px] gap-2 rounded-[14px] p-[10px] text-base font-semibold ">
            إرسال للمراجعة
          </Button>
        </div>
      </div>
    </>
  );
}
