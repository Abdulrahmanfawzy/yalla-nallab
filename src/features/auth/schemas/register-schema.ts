import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(1, "الاسم مطلوب"),

    phone: z
      .string()
      .min(1, "رقم التليفون مطلوب")
      .regex(/^01[0125][0-9]{8}$/, "رقم التليفون غير صحيح"),

    email: z
      .string()
      .min(1, "البريد الإلكتروني مطلوب")
      .email("البريد الإلكتروني غير صحيح"),

    password: z
      .string()
      .min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف"),

    confirmPassword: z
      .string()
      .min(1, "تأكيد كلمة المرور مطلوب"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;