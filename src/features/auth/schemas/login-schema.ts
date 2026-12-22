
import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "البريد الإلكتروني أو رقم الهاتف مطلوب"),

  password: z
    .string()
    .min(1, "كلمة المرور مطلوبة")
    .min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
