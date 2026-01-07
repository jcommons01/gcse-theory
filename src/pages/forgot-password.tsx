import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { useRouter } from "next/router";
import TopBar from "@/components/TopBar";
import { auth } from "@/lib/firebase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    try {
      setError(null);
      await sendPasswordResetEmail(auth, email.trim());
      setStatus("sent");
    } catch (err: any) {
      const code = err?.code as string | undefined;
      if (code === "auth/user-not-found") {
        setError("We couldn't find an account with that email.");
      } else if (code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Couldn't send reset link. Please try again.");
      }
      setStatus("idle");
    }
  }

  return (
    <>
      <Head>
        <title>Reset password c GCSE Theory</title>
        <meta
          name="description"
          content="Reset your GCSE Theory account password by email."
        />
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

        <TopBar />

        <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/90" />
            Reset password
          </div>

          <h1 className="text-center text-4xl font-semibold tracking-tight sm:text-5xl">
            Forgot your password?
          </h1>
          <p className="mt-3 max-w-xl text-center text-sm text-white/70 sm:text-base">
            Enter the email you use for GCSE Theory and we7ll send you a link
            to reset your password.
          </p>

          <div className="mt-10 w-full max-w-xl">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
              <form onSubmit={onSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                    {error}
                  </div>
                )}

                {status === "sent" && !error && (
                  <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
                    If an account exists for that email, a reset link has been
                    sent. Please check your inbox/spam folder.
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

                <button
                  type="submit"
                  disabled={status === "loading" || email.trim().length <= 3}
                  className="mt-2 w-full rounded-2xl bg-gradient-to-r from-cyan-500/90 to-blue-500/90 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:from-cyan-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "loading" ? "Sending link..." : "Send reset link"}
                </button>

                <p className="pt-2 text-center text-sm text-white/65">
                  Remembered it?{" "}
                  <button
                    type="button"
                    onClick={() => router.push("/login")}
                    className="text-cyan-200/90 hover:text-cyan-200"
                  >
                    Go back to log in
                  </button>
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
