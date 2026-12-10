
"use client";

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { otpSchema } from "../schemas/otp-schema";
import { zodResolver } from "@hookform/resolvers/zod";

type OTPFormValues = {
  otp: string;
};

export default function OTPForm() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(30);

  const {
    handleSubmit,
    control,
    formState: { isValid },
  } = useForm<OTPFormValues>({
      resolver: zodResolver(otpSchema),
    mode: "onChange",
    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  function onSubmit(data: OTPFormValues) {
    console.log(data);
    router.push("/new-password");
  }

  function resendCode() {
    setSeconds(30);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full space-y-6"
    >
      <Controller
        name="otp"
        control={control}
        rules={{
          required: true,
          minLength: 4,
          maxLength: 4,
        }}
        render={({ field }) => (
          <InputOTP
            maxLength={4}
            value={field.value}
            onChange={field.onChange}
            dir="ltr"
            containerClassName="justify-center"
          >
            <InputOTPGroup className="gap-4">
              {[0, 1, 2, 3].map((index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  className="size-14 rounded-full border border-line bg-surface-3 text-lg"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
        )}
      />

      <div className="text-center text-sm text-brand-bright" dir="ltr">
        00:{String(seconds).padStart(2, "0")}
      </div>

      <div className="text-center text-sm text-ink-muted">
        لم يصلك الكود؟{" "}
        <button
          type="button"
          disabled={seconds > 0}
          onClick={resendCode}
          className="font-medium text-brand-bright disabled:opacity-40"
        >
          إعادة إرسال الكود
        </button>
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        تحقق
      </button>
    </form>
  );
}
