import { z } from "zod"

export const clubInfoSchema = z.object({
  name: z.string().trim().min(2, "اكتب اسم النادي أو الملعب"),
  phone: z.string().regex(/^01[0125]\d{8}$/, "اكتب رقم تليفون مصري صحيح"),
  email: z.email("اكتب بريد إلكتروني صحيح"),
  address: z.string().trim().min(3, "اكتب العنوان"),
  whatsapp: z
    .string()
    .regex(
      /^(https?:\/\/)?(wa\.me|api\.whatsapp\.com)\/.+/i,
      "اكتب رابط واتساب صحيح مثل wa.me/2010xxxxxxxx",
    ),
})

export type ClubInfoValues = z.infer<typeof clubInfoSchema>