
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/symbol-dark 1.svg";
import googleLogo from "@/assets/Frame.svg";
import facebook from "@/assets/Frame (1).svg";
import apple from "@/assets/Vector.svg";

import LoginForm from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center space-y-6 rounded-lg bg-surface-1 p-8 shadow-lg">
      <Image src={logo} alt="شعار يلا نلعب" width={100} height={100} />

      <div className="space-y-2">
        <h2 className="text-center text-2xl font-bold">
          أهلاً بعودتك!
        </h2>

        <p className="text-center text-sm text-ink-muted">
          سجّل دخولك واكتشف أقرب فرصة للعب.
        </p>
      </div>

      <LoginForm />

      <div className="flex w-full items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="text-sm text-ink-muted">أو</span>
        <div className="h-px flex-1 bg-line" />
      </div>

      <div className="flex w-full items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Apple"
          className="flex w-full items-center justify-center rounded-lg bg-surface-3 px-4 py-3 hover:bg-surface-2"
        >
          <Image src={apple} alt="" width={20} height={20} />
        </button>

        <button
          type="button"
          aria-label="Facebook"
          className="flex w-full items-center justify-center rounded-lg bg-surface-3 px-4 py-3 hover:bg-surface-2"
        >
          <Image src={facebook} alt="" width={20} height={20} />
        </button>

        <button
          type="button"
          aria-label="Google"
          className="flex w-full items-center justify-center rounded-lg bg-surface-3 px-4 py-3 hover:bg-surface-2"
        >
          <Image src={googleLogo} alt="" width={20} height={20} />
        </button>
      </div>

      <p className="text-sm text-ink-muted">
        لسه معندكش حساب؟{" "}
        <Link href="/register" className="font-medium text-lime">
          إنشاء حساب
        </Link>
      </p>
    </div>
  );
}
