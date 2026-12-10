"use client";

import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { newPasswordSchema } from "../schemas/new-password-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../schemas/forgot-password-schema";

type ForgotPasswordFormValues = {
  phone: string;
};
export default function ForgotPasswordForm() {
      const router = useRouter();

     const {
        handleSubmit,
        register,
        formState: { errors, isValid },
      } = useForm<ForgotPasswordFormValues>({mode: "onChange",
          resolver: zodResolver(forgotPasswordSchema),
      });

       function onSubmit(data: ForgotPasswordFormValues) {
    console.log(data);
     router.push("/otp");
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
       
        <div className="space-y-2">
          <Label htmlFor="phone">رقم التليفون</Label>
          <Input
            id="phone"
            placeholder="اكتب رقم تليفونك"
            {...register("phone")}
            required
          />
           {errors.phone && (
          <p className="text-sm text-destructive">
            {errors.phone.message}
          </p>
        )}
        </div>

        
       

       <button
        type="submit"
        className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        disabled={!isValid}
      >
        إرسال الرمز
      </button>
      </form>
    </div>
  )
}
