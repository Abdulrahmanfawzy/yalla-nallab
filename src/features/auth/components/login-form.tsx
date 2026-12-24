
"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoginFormValues, loginSchema } from "../schemas/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";


export default function LoginForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isValid},
  } = useForm<LoginFormValues>({mode: "onChange",
    resolver: zodResolver(loginSchema),
  });

  const [isLoading, setIsLoading] = useState(false);
const [serverError, setServerError] = useState("");
  const router = useRouter();
async function onSubmit(data: LoginFormValues) {
  setIsLoading(true);
  setServerError("");

  try {
    const result = await signIn("credentials", {
      identifier: data.identifier,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      setServerError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      return;
    }

   router.replace("/owner/dashboard");
  } catch {
    setServerError("حدث خطأ، حاول مرة أخرى");
  } finally {
    setIsLoading(false);
  }
}

  return (
    <form
     className="w-full space-y-5 text-right"
    dir="rtl" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="identifier">
          البريد الإلكتروني أو رقم الهاتف
        </Label>

        <Input
          id="identifier"
          type="text"
          placeholder="اكتب البريد الإلكتروني أو رقم الهاتف"
          className="w-full h-13"
          required
          {...register("identifier")}
        />

        {errors.identifier && (
          <p className="text-sm text-destructive">
            {errors.identifier.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">كلمة المرور</Label>

        <Input
          id="password"
          type="password"
          placeholder="اكتب كلمة المرور"
          className="w-full h-13"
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
{serverError && (
  <p className="text-sm text-destructive">
    {serverError}
  </p>
)}
      <button
       disabled={!isValid || isLoading}
        type="submit"
        className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
      {isLoading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
      </button>
    </form>
  );
}
