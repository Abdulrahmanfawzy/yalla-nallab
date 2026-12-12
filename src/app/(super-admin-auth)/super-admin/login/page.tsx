
import LoginForm from "@/features/auth/components/login-form";
export default function SuperAdminLoginPage() {
  return (
    <section className="flex min-h-[calc(100vh-24px)] items-center justify-center px-6 py-12 md:justify-end md:px-[9%]">
      <div className="w-full max-w-95">
        {/* Admin Icon */}
        <div className="mb-7 flex justify-center">
          <svg
            width="64"
            height="72"
            viewBox="0 0 64 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="32" cy="10" r="9" fill="#B8DC72" />
            <path
              d="M8 20C14 31 22 37 32 37C42 37 50 31 56 20M32 37V68"
              stroke="#238B78"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="mb-10 space-y-3">
          <h1 className="text-center text-3xl font-bold text-ink">
            أهلًا بعودتك
          </h1>

          <p className="text-center text-base text-ink-muted">
            سجّل دخولك لمتابعة المنصة وإدارة كل التفاصيل.
          </p>
        </div>

         <LoginForm />

        <p className="mt-8 text-center text-sm text-ink-muted">
          هذه المساحة مخصصة للمشرفين المصرح لهم فقط.
        </p>
      </div>
    </section>
  );
}