import { z } from "zod";

export const otpSchema = z.object({
  otp: z
    .string()
    .length(4, "كود التحقق يجب أن يتكون من 4 أرقام")
    .regex(/^[0-9]{4}$/, "كود التحقق يجب أن يحتوي على أرقام فقط"),
});

export type OTPFormValues = z.infer<typeof otpSchema>;