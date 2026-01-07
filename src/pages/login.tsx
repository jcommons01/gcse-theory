import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import TopBar from "@/components/TopBar";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const canSubmit = useMemo(() => {
    return email.trim().length > 3 && password.trim().length > 3 && status !== "loading";
  }, [email, password, status]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("loading");
    try {
      setError(null);

      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      await signInWithEmailAndPassword(auth, email.trim(), password);

      await router.push("/account");
    } catch (err: any) {
      const message = err?.code
        ? formatFirebaseError(err.code)
        : "Something went wrong while logging in. Please try again.";
      setError(message);
    } finally {
      setStatus("idle");
    }
  }

  function formatFirebaseError(code: string): string {
    switch (code) {
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "Incorrect email or password.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      default:
        return "Could not log you in. Please try again.";
    }
  }

  return (
    <>
      <Head>
        <title>Log in • GCSE Theory</title>
        <meta name="description" content="Log in to GCSE Theory." />
      </Head>

      <main className="min-h-screen bg-slate-950 text-white">
        {/* Background */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-purple-950" />
          <div className="absolute -left-40 top-40 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute left-1/2 top-[55%] h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
        </div>

        {/* Top bar (shared) */}
        <TopBar />

        {/* Content */}
        <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/90" />
            Account
          </div>

          <h1 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">
            Welcome back.
          </h1>
          <p className="mt-3 max-w-xl text-center text-sm text-white/70 sm:text-base">
            Log in to continue your revision and pick up where you left off.
          </p>

          <div className="mt-10 w-full max-w-xl">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
              <form onSubmit={onSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                    {error}
                  </div>
                )}
                <div>
                  <label className="mb-2 block text-sm text-white/80">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none ring-0 focus:border-cyan-300/40 focus:bg-black/30"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">Password</label>
                  <div className="relative">
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 pr-12 text-sm text-white placeholder:text-white/35 outline-none ring-0 focus:border-cyan-300/40 focus:bg-black/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 rounded border-white/20 bg-white/10"
                    />
                    Remember me
                  </label>

                  <Link href="/forgot-password" className="text-sm text-cyan-200/90 hover:text-cyan-200">
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="mt-2 w-full rounded-2xl bg-gradient-to-r from-cyan-500/90 to-blue-500/90 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:from-cyan-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "loading" ? "Logging in..." : "Log in"}
                </button>

                <div className="relative py-3">
                  <div className="h-px w-full bg-white/10" />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-white/55 backdrop-blur">
                    or
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 backdrop-blur hover:bg-white/10"
                    onClick={() => {}}
                  >
                    Continue with Google
                  </button>
                  <button
                    type="button"
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 backdrop-blur hover:bg-white/10"
                    onClick={() => {}}
                  >
                    Continue with Apple
                  </button>
                </div>

                <p className="pt-2 text-center text-sm text-white/65">
                  Don’t have an account?{" "}
                  <Link href="/signup" className="text-cyan-200/90 hover:text-cyan-200">
                    Create one
                  </Link>
                </p>
              </form>
            </div>

            <p className="mt-4 text-center text-xs text-white/45">
              By logging in, you agree to our{" "}
              <Link href="/terms" className="underline decoration-white/20 hover:decoration-white/40">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline decoration-white/20 hover:decoration-white/40">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
