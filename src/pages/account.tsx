import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import TopBar from "@/components/TopBar";
import { useAuth } from "@/context/AuthContext";
import { auth, db } from "@/lib/firebase";

export default function AccountPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const displayName = user?.displayName || "Your account";
  const email = user?.email || "Not available";
  const [isPro, setIsPro] = useState(false);
    const [cancelMessage, setCancelMessage] = useState<string | null>(null);

  async function handleLogout() {
    try {
      await signOut(auth);
      await router.push("/login");
    } catch {
      // Optionally show a toast/error; keep silent for now
    }
  }

  // Keep subscription status in sync with Firestore user document
  useEffect(() => {
    if (!user) {
      setIsPro(false);
      return;
    }

    const ref = doc(db, "users", user.uid);
    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data() as { isPro?: boolean } | undefined;
      setIsPro(Boolean(data?.isPro));
    });

    return () => unsub();
  }, [user]);

  // TODO: Wire this up to Stripe checkout/portal when subscriptions are added.
  // This calls an API route which will create a Stripe Checkout Session.
  async function handleUpgrade() {
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ uid: user?.uid, email: user?.email ?? null }),
      });

      if (!res.ok) {
        console.error("Failed to create checkout session", res.status);
        return;
      }

      const data = (await res.json()) as { url?: string };

      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Checkout session response missing url");
      }
    } catch (err) {
      console.error("Error starting checkout", err);
    }
  }

  // Cancel the active Stripe subscription for this user (if any)
  async function handleCancelSubscription() {
    if (!user) return;

    try {
      const res = await fetch("/api/cancel-subscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ uid: user.uid }),
      });

      if (!res.ok) {
        console.error("Failed to cancel subscription", res.status);
        setCancelMessage("We couldn't cancel your subscription right now. Please try again in a moment.");
        return;
      }

      setCancelMessage(
        "Your Pro subscription has been cancelled. You'll keep access to GCSE Theory Pro until the end of your current billing period."
      );
    } catch (err) {
      console.error("Error cancelling subscription", err);
      setCancelMessage("Something went wrong while cancelling. Please refresh and try again.");
    }
  }

  if (!loading && !user) {
    router.replace("/login");
  }

  return (
    <>
      <Head>
        <title>Account | GCSE Theory</title>
      </Head>

      <main className="min-h-screen text-white">
        <Background />
        <TopBar />

        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto max-w-xl text-center">
              <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {loading ? "Loading account" : "Account"}
              </span>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                {loading ? "Checking your details..." : displayName}
              </h1>

              {!loading && (
                <p className="mx-auto mt-4 max-w-xl text-sm text-white/75 sm:text-base">
                  Signed in as <span className="font-medium text-white">{email}</span>.
                </p>
              )}
            </div>

            <div className="mt-10 grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/80 backdrop-blur-xl sm:grid-cols-2 sm:p-8">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60">
                  Profile
                </h2>
                <div className="rounded-2xl bg-black/20 px-4 py-3">
                  <div className="text-xs text-white/50">Name</div>
                  <div className="text-sm font-medium text-white">
                    {user?.displayName || "Not set"}
                  </div>
                </div>
                <div className="rounded-2xl bg-black/20 px-4 py-3">
                  <div className="text-xs text-white/50">Email</div>
                  <div className="text-sm font-medium text-white">{email}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60">
                  Session
                </h2>
                <p className="text-xs text-white/55">
                  Use this area to manage your GCSE Theory account. In the
                  future you'll be able to see saved progress and personalise
                  your revision.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-2xl bg-gradient-to-r from-red-500/90 to-rose-500/90 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-red-500/20 transition hover:from-red-500 hover:to-rose-500 disabled:opacity-70"
                    disabled={loading}
                  >
                    Log out
                  </button>

                  <Link
                    href="/"
                    className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-xs font-semibold hover:bg-white/10"
                  >
                    Back to home
                  </Link>
                </div>
              </div>
            </div>

            {/* Upgrade section */}
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/80 backdrop-blur-xl sm:p-8">
              {cancelMessage && (
                <div className="mb-4 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-xs text-emerald-100">
                  {cancelMessage}
                </div>
              )}

              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    {isPro ? "Subscription" : "Upgrade to Pro"}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-medium text-white/85">
                      <span className="h-2 w-2 rounded-full bg-sky-300/90" />
                      {isPro ? "Pro Plan" : "Free Plan"}
                    </div>
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.65rem] font-medium text-emerald-200">
                      Current plan
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-emerald-200 sm:text-sm">
                    Pro is £4.99 per month.
                  </p>

                  <p className="mt-3 max-w-xl text-xs text-white/65 sm:text-sm">
                    {isPro
                      ? "You have GCSE Theory Pro. Thank you for supporting the project — you can cancel anytime from this page."
                      : "You're on the free plan. It's perfect for trying GCSE Theory, but some subtopics and longer question sets stay locked until you upgrade."}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-white/65 sm:text-sm">
                    <li className="flex items-start gap-2">
                      <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-sky-300/80" />
                      <span>
                        {isPro
                          ? "All subjects and subtopics unlocked, with larger question sets."
                          : "Many subtopics are locked with a Pro badge — upgrading unlocks every topic in Maths, English and Science."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-sky-300/60" />
                      <span>Clean, distraction-free layout with no adverts.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-sky-300/60" />
                      <span>
                        {isPro
                          ? "Cancel anytime — your access will last until the end of your current billing period."
                          : "Simple monthly subscription via Stripe. Cancel anytime from this page."}
                      </span>
                    </li>
                  </ul>

                  {isPro && (
                    <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-white/60">
                        Billing
                      </h3>
                      <dl className="mt-3 space-y-1.5 text-xs text-white/70 sm:text-sm">
                        <div className="flex justify-between gap-4">
                          <dt className="text-white/55">Plan</dt>
                          <dd className="font-medium text-white/85">GCSE Theory Pro</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-white/55">Billing cycle</dt>
                          <dd className="font-medium text-white/85">Monthly</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-white/55">Next renewal</dt>
                          <dd className="font-medium text-white/85">—</dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>

                <div className="mt-2 w-full max-w-xs space-y-4 sm:mt-0">
                  {isPro ? (
                    <>
                      <button
                        type="button"
                        onClick={handleCancelSubscription}
                        className="w-full rounded-2xl border border-white/15 bg-black/40 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-black/40 transition hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 active:scale-[0.99]"
                      >
                        Cancel Pro subscription
                      </button>

                      <p className="text-[0.7rem] text-white/55">
                        Your subscription is managed securely via Stripe. If you ever
                        change your mind, you can cancel in a couple of clicks and keep
                        access until the end of your current billing period.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="rounded-2xl border border-cyan-400/40 bg-black/40 p-4 shadow-lg shadow-cyan-500/20">
                        <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-cyan-200">
                          GCSE Theory Pro
                        </p>
                        <p className="mt-2 text-sm font-semibold text-white">
                          Unlock every topic, all questions, and future tools.
                        </p>

                        <ul className="mt-3 space-y-1.5 text-[0.7rem] text-white/75">
                          <li className="flex items-start gap-2">
                            <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                            <span>Remove all Pro locks in Maths, English and Science.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
                            <span>Bigger question sets for deeper practice and exam-style runs.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-cyan-300/70" />
                            <span>Ongoing updates — new questions and revision tools as they ship.</span>
                          </li>
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={handleUpgrade}
                        className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:from-cyan-400 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 active:scale-[0.99]"
                      >
                        Upgrade to Pro — continue to checkout
                      </button>

                      <p className="text-[0.7rem] text-white/55">
                        🔒 Secure payment via Stripe. Simple monthly subscription, no
                        hidden extras, and you can cancel anytime from this page.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-[#050A18]" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0B1B4A] via-[#050A18] to-black opacity-90" />
      <div className="fixed -z-10 left-[-120px] top-[-140px] h-[420px] w-[420px] rounded-full bg-blue-500/25 blur-3xl" />
      <div className="fixed -z-10 right-[-140px] top-[80px] h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
      <div className="fixed -z-10 bottom-[-160px] left-[20%] h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-3xl" />
    </>
  );
}
