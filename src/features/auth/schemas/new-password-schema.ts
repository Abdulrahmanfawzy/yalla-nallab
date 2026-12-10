import { z } from "zod";

export const newPasswordSchema = z
  .object({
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

export type NewPasswordFormValues = z.infer<
  typeof newPasswordSchema
>;