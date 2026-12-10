
"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema } from "../schemas/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";

type LoginFormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isValid},
  } = useForm<LoginFormValues>({mode: "onChange",
    resolver: zodResolver(loginSchema),
  });

  function onSubmit(data: LoginFormValues) {
    console.log(data);
  }

  return (
    <form
     className="w-full space-y-5 text-right"
    dir="rtl" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="email">
          البريد الإلكتروني أو رقم الهاتف
        </Label>

        <Input
          id="email"
          type="text"
          placeholder="اكتب البريد الإلكتروني أو رقم الهاتف"
          className="w-full"
          required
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
          className="w-full"
          {...register("password")}
        />

        {errors.password && (
          <p className="text-sm text-destructive">
            {errors.password.message}
          </p>
        )}

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-lime"
          >
            نسيت كلمة المرور؟
          </Link>
        </div>
      </div>

      <button
       disabled={!isValid}
        type="submit"
        className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        تسجيل الدخول
      </button>
    </form>
  );
}
