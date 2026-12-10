
import ForgotPasswordForm from "@/features/auth/components/forgot-password-form";
import Image from "next/image";
import lock from "@/assets/lock-icon.svg";

export default function ForgotPasswordPage() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center space-y-6 rounded-lg bg-surface-1 p-8 shadow-lg">
      <Image src={lock} alt="Lock Icon" width={100} height={100} />

      <div className="space-y-2">
        <h2 className="text-center text-2xl font-bold">
          نسيت كلمة المرور؟
        </h2>

        <p className="text-center text-sm text-ink-muted">
          ولا يهمك، اكتب رقم تليفونك وهنبعتلك كود التحقق.
        </p>
      </div>

      <ForgotPasswordForm />
    </div>
  );
}
