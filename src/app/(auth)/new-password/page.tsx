
import Image from "next/image";

import NewPasswordForm from "@/features/auth/components/new-password-form";
import lock from "@/assets/pass-icon.svg";

export default function NewPasswordPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center space-y-6 rounded-lg bg-surface-1 p-8 shadow-lg">
      <Image src={lock} alt="" width={80} height={80} />

      <div className="space-y-2">
        <h2 className="text-center text-2xl font-bold">
          إنشاء كلمة مرور جديدة
        </h2>

        <p className="text-center text-sm text-ink-muted">
          اختر كلمة مرور قوية لا تقل عن 8 أحرف.
        </p>
      </div>

      <NewPasswordForm />
    </div>
  );
}
