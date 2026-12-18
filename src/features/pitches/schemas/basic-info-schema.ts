import { z } from "zod"

export const basicInfoSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "اسم الملعب مطلوب")
    .min(3, "اسم الملعب لازم يكون 3 حروف على الأقل")
    .max(60, "اسم الملعب لازم ميزيدش عن 60 حرف"),
  sportType: z.string().min(1, "اختار نوع الرياضة"),
  pitchSize: z.string().min(1, "اختار حجم الملعب"),
  city: z.string().min(1, "اختار المدينة"),
  address: z
    .string()
    .trim()
    .min(1, "العنوان مطلوب")
    .min(5, "اكتب العنوان بالتفصيل")
    .max(200, "العنوان لازم ميزيدش عن 200 حرف"),
  // description is optional: an empty string is allowed
  description: z.string().trim().max(500, "الوصف لازم ميزيدش عن 500 حرف"),
  services: z.array(z.string()),
})

export type BasicInfoValues = z.infer<typeof basicInfoSchema>
