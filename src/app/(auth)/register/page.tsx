import Image from "next/image";
import Link from "next/link";
import AuthBackground from "@/features/auth/components/auth-background";
import logo from "@/assets/symbol-dark 1.svg";
import RegisterForm from "@/features/auth/components/register-form";

export default function RegisterPage() {
 

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-y-auto bg-background px-4 py-8"
    >
      <AuthBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center space-y-6 rounded-lg bg-surface-1 p-8 shadow-lg">
        <Image src={logo} alt="شعار يلا نلعب" width={100} height={100} />

        <div className="space-y-2">
          <h2 className="text-center text-2xl font-bold">
           سجل دخولك
          </h2>
          <p className="text-center text-sm text-ink-muted">
           كمل معلومات حسابك
          </p>
        </div>

              <RegisterForm/>
        <p className="text-sm text-ink-muted">
          عندك حساب بالفعل  {" "}
          <Link
            href="/login"
            className="font-medium text-lime"
          >
           سجل دخولك
          </Link>
        </p>
      </div>
    </main>
  );
}
