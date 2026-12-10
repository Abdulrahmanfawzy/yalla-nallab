
import Image from "next/image";

import OTPForm from "@/features/auth/components/otp-form";
import check from "@/assets/check27.svg";

export default function OTPPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center space-y-6 rounded-lg bg-surface-1 p-8 shadow-lg">
      <Image src={check} alt="" width={80} height={80} />

      <div className="space-y-2">
        <h2 className="text-center text-2xl font-bold">
          التحقق من رقم التليفون
        </h2>

        <p className="text-center text-sm text-ink-muted">
          اكتب الكود اللي اتبعت على رقم
          <br />
          010xxxx301
        </p>
      </div>

      <OTPForm />
    </div>
  );
}
