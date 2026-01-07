import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase";
import TopBar from "@/components/TopBar";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const passwordOk = password.trim().length >= 6;
  const matches = password === confirm;

  const canSubmit = useMemo(() => {
    return (
      name.trim().length >= 2 &&
      email.trim().length > 3 &&
      passwordOk &&
      matches &&
      agree &&
      status !== "loading"
    );
  }, [name, email, passwordOk, matches, agree, status]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("loading");
    try {
      setError(null);

      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);

      if (name.trim().length > 0) {
        try {
          await updateProfile(credential.user, { displayName: name.trim() });
        } catch {
          // Non-fatal: ignore profile update errors
        }
      }

      await router.push("/account");
    } catch (err: any) {
      const message = err?.code
        ? formatFirebaseError(err.code)
        : "Something went wrong creating your account. Please try again.";
      setError(message);
    } finally {
      setStatus("idle");
    }
  }

  function formatFirebaseError(code: string): string {
    switch (code) {
      case "auth/email-already-in-use":
        return "An account with that email already exists.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/weak-password":
        return "Password is too weak. Try a stronger one.";
      default:
        return "Could not create your account. Please try again.";
    }
  }

  return (
    <>
      <Head>
        <title>Sign up • GCSE Theory</title>
        <meta name="description" content="Create your GCSE Theory account." />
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
            Create account
          </div>

          <h1 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">
            Start revising smarter.
          </h1>
          <p className="mt-3 max-w-xl text-center text-sm text-white/70 sm:text-base">
            Create an account to save progress, get instant feedback, and stay consistent.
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
                  <label className="mb-2 block text-sm text-white/80">Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none ring-0 focus:border-cyan-300/40 focus:bg-black/30"
                  />
                </div>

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
                      autoComplete="new-password"
                      placeholder="At least 6 characters"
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

                  <div className="mt-2 text-xs text-white/55">
                    {password.length === 0 ? (
                      <span>Use a strong password you’ll remember.</span>
                    ) : passwordOk ? (
                      <span className="text-cyan-200/90">Looks good.</span>
                    ) : (
                      <span className="text-white/55">Password should be 6+ characters.</span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/80">Confirm password</label>
                  <input
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Repeat your password"
                    className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none ring-0 focus:border-cyan-300/40 focus:bg-black/30"
                  />
                  {confirm.length > 0 && (
                    <div className="mt-2 text-xs text-white/55">
                      {matches ? (
                        <span className="text-cyan-200/90">Passwords match.</span>
                      ) : (
                        <span className="text-white/55">Passwords don’t match.</span>
                      )}
                    </div>
                  )}
                </div>

                <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm text-white/70">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-white/20 bg-white/10"
                  />
                  <span>
                    I agree to the{" "}
                    <Link href="/terms" className="text-cyan-200/90 hover:text-cyan-200">
                      Terms
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-cyan-200/90 hover:text-cyan-200">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="mt-2 w-full rounded-2xl bg-gradient-to-r from-cyan-500/90 to-blue-500/90 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:from-cyan-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "loading" ? "Creating account..." : "Create account"}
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
                    Sign up with Google
                  </button>
                  <button
                    type="button"
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 backdrop-blur hover:bg-white/10"
                    onClick={() => {}}
                  >
                    Sign up with Apple
                  </button>
                </div>

                <p className="pt-2 text-center text-sm text-white/65">
                  Already have an account?{" "}
                  <Link href="/login" className="text-cyan-200/90 hover:text-cyan-200">
                    Log in
                  </Link>
                </p>
              </form>
            </div>

            <p className="mt-4 text-center text-xs text-white/45">
              You can start revising immediately after creating your account.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
