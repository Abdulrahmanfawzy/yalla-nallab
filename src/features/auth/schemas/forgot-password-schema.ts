import { z } from "zod";

export const forgotPasswordSchema = z.object({
  phone: z
    .string()
    .min(1, "رقم التليفون مطلوب")
    .regex(/^01[0125][0-9]{8}$/, "رقم التليفون غير صحيح"),
});

export type ForgotPasswordFormValues = z.infer<
  typeof forgotPasswordSchema
>;