
"use client";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import Image from "next/image";
import done from "@/assets/Frame 2121454026.svg";
import { newPasswordSchema } from "../schemas/new-password-schema";
import { zodResolver } from "@hookform/resolvers/zod";
type NewPasswordFormValues = {
  password: string;
  confirmPassword: string;
};

export default function NewPasswordForm() {
  const router = useRouter();
const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const {
    handleSubmit,
    register,
    watch,
    formState: { errors, isValid },
  } = useForm<NewPasswordFormValues>({
    mode: "onChange",
      resolver: zodResolver(newPasswordSchema),
  });

  const password = watch("password");

  function onSubmit(data: NewPasswordFormValues) {
    console.log(data);
     setIsSuccessOpen(true);
  }

  return (
   <>
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full space-y-5"
    >
      <div className="space-y-2">
        <Label htmlFor="password">كلمة المرور الجديدة</Label>

        <Input
          id="password"
          type="password"
          placeholder="اكتب كلمة مرور قوية"
          {...register("password", {
            required: "كلمة المرور مطلوبة",
            minLength: {
              value: 8,
              message: "كلمة المرور يجب ألا تقل عن 8 أحرف",
            },
          })}
        />

        {errors.password && (
          <p className="text-sm text-destructive">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>

        <Input
          id="confirmPassword"
          type="password"
          placeholder="أعد كتابة كلمة المرور"
          {...register("confirmPassword", {
            required: "تأكيد كلمة المرور مطلوب",
            validate: (value) =>
              value === password || "كلمتا المرور غير متطابقتين",
          })}
        />

        {errors.confirmPassword && (
          <p className="text-sm text-destructive">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        حفظ
      </button>
    </form>
<Dialog  open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
  <DialogContent
    showCloseButton={false}
    className=" border-0 bg-surface-3 p-8"
  >
    <div className="flex flex-col items-center gap-6">
      <Image src={done} alt="تم بنجاح" width={200} height={200} />

      <DialogTitle className="text-center text-lg font-bold text-ink">
        تم تغيير كلمة المرور بنجاح
      </DialogTitle>

      <button
        type="button"
        onClick={() => router.push("/login")}
        className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
      >
        تسجيل الدخول
      </button>
    </div>
  </DialogContent>
</Dialog>
    
   </>
     
  );
}
