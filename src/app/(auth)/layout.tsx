
import type { ReactNode } from "react";
import AuthBackground from "@/features/auth/components/auth-background";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-y-auto bg-background px-4 py-8"
    >
      <AuthBackground />

      <div className="relative z-10 w-full">
        {children}
      </div>
    </main>
  );
}
