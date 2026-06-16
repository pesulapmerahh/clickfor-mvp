"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const MOCK_PASSWORD_MIN = 10;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; root?: string }>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const newErrors: typeof errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) newErrors.email = "Email wajib diisi.";
    else if (!emailRegex.test(email)) newErrors.email = "Format email tidak valid.";
    if (!password) newErrors.password = "Password wajib diisi.";
    else if (password.length < MOCK_PASSWORD_MIN)
      newErrors.password = `Password minimal ${MOCK_PASSWORD_MIN} karakter.`;
    return newErrors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    // Keep a short authentication delay before opening onboarding.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    router.push("/welcome");
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background p-6 md:p-10">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,oklch(0.849_0.207_128.8_/_0.12),transparent)]" />

      {/* Theme toggle */}
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <LogoMark size={44} />
          <div className="text-center">
            <p className="font-mono text-xs text-muted-foreground">
              Masuk ke akun kamu
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-black/5 dark:shadow-black/30">
          <form onSubmit={handleSubmit} className="p-7">
            <h1 className="mb-1 font-commune text-4xl">Hi, Kamu.</h1>
            <p className="mb-6 text-sm text-muted-foreground">
              Masukkan email dan password untuk lanjut.
            </p>

            {errors.root && (
              <div className="mb-4 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {errors.root}
              </div>
            )}

            <div className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="kamu@email.com"
                  className={errors.email ? "border-destructive ring-destructive/20" : ""}
                  autoComplete="email"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    placeholder="Minimal 10 karakter"
                    className={`pr-10 ${errors.password ? "border-destructive ring-destructive/20" : ""}`}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                    aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password}</p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              className="mt-6 h-11 w-full gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Masuk...
                </>
              ) : (
                <>
                  Masuk
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">Atau lanjutkan dengan</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Social */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Google", icon: GoogleIcon },
                { label: "Apple", icon: AppleIcon },
                { label: "Meta", icon: MetaIcon },
              ].map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  className="flex h-10 items-center justify-center rounded-xl border border-border bg-background transition hover:bg-muted"
                  aria-label={`Masuk dengan ${label}`}
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>

            <p className="mt-5 text-center text-sm text-muted-foreground">
              Belum punya akun?{" "}
              <button
                type="button"
                onClick={() => router.push("/welcome")}
                className="font-semibold text-primary hover:underline"
              >
                Daftar sekarang
              </button>
            </p>
          </form>
        </div>

        <p className="mt-5 text-center font-mono text-xs text-muted-foreground/50">
          © 2026 clickfor.run
        </p>
      </motion.div>
    </main>
  );
}

/* ── Logo Mark component ── */
function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <div className="flex items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer box lime */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="5"
          fill="oklch(0.849 0.207 128.8)"
          stroke="oklch(0.849 0.207 128.8)"
          strokeWidth="1"
        />
        {/* Inner box black offset */}
        <rect
          x="6"
          y="6"
          width="32"
          height="32"
          rx="4"
          fill="oklch(0.08 0.01 128.8)"
        />
        {/* Speed lines */}
        <path
          d="M10 21 L16 21"
          stroke="oklch(0.849 0.207 128.8)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M10 25 L14 25"
          stroke="oklch(0.849 0.207 128.8)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Lightning bolt */}
        <path
          d="M23 10 L18 22 L22 22 L17 34 L30 19 L25 19 L30 10 Z"
          fill="oklch(0.849 0.207 128.8)"
        />
      </svg>
      <span className="font-sans font-black text-2xl tracking-tight">
        click4
        <span className="text-primary">.run</span>
      </span>
    </div>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function MetaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303z" />
    </svg>
  );
}
