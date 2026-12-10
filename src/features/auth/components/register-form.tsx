"use client";

import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerSchema, type RegisterFormValues } from "../schemas/register-schema";
import { zodResolver } from "@hookform/resolvers/zod";



export default function RegisterForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isValid },
  } = useForm<RegisterFormValues>({ mode: "onChange",
      resolver: zodResolver(registerSchema),
   });

  function onSubmit(data: RegisterFormValues) {
    console.log(data);
  }
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">الاسم</Label>
          <Input
            id="name"
            placeholder="اكتب اسمك بالكامل"
            {...register("name")}
          />
           {errors.name && (
          <p className="text-sm text-destructive">
            {errors.name.message}
          </p>
        )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">رقم التليفون</Label>
          <Input
            id="phone"
            placeholder="اكتب رقم تليفونك"
            {...register("phone")}
          />
           {errors.phone && (
          <p className="text-sm text-destructive">
            {errors.phone.message}
          </p>
        )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">البريد الإلكتروني</Label>
          <Input
            id="email"
            type="email"
            placeholder="اكتب بريدك الإلكتروني"
            {...register("email")}
          />
           {errors.email && (
          <p className="text-sm text-destructive">
            {errors.email.message}
          </p>
        )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">كلمة المرور</Label>
          <Input
            id="password"
            type="password"
            placeholder="اكتب كلمة المرور"
            {...register("password")}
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
            placeholder=" دخل كلمة المرور"
            {...register("confirmPassword")}
          />
           {errors.confirmPassword && (
          <p className="text-sm text-destructive">
            {errors.confirmPassword.message}
          </p>
        )}
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          disabled={!isValid}
        >
          يلا نلعب
        </button>
      </form>
    </>
  );
}
