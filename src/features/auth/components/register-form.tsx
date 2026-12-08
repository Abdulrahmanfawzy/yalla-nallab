"use client";

import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type RegisterFormValues = {
  name: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterForm() {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<RegisterFormValues>();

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
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">رقم التليفون</Label>
          <Input
            id="phone"
            placeholder="اكتب رقم تليفونك"
            {...register("phone")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">البريد الإلكتروني</Label>
          <Input
            id="email"
            type="email"
            placeholder="اكتب بريدك الإلكتروني"
            {...register("email")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">كلمة المرور</Label>
          <Input
            id="password"
            type="password"
            placeholder="اكتب كلمة المرور"
            {...register("password")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder=" دخل كلمة المرور"
            {...register("confirmPassword")}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          يلا نلعب
        </button>
      </form>
    </>
  );
}
