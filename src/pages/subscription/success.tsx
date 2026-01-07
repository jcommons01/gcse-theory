import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import TopBar from "@/components/TopBar";

export default function SubscriptionSuccessPage() {
  const router = useRouter();
  const sessionId = router.query.session_id;
  const sessionLabel =
    typeof sessionId === "string" && sessionId.trim().length > 0
      ? sessionId
      : null;

  return (
    <>
      <Head>
        <title>Subscription successful | GCSE Theory</title>
        <meta
          name="description"
          content="Your GCSE Theory Pro subscription has been set up."
        />
      </Head>

      <main className="min-h-screen text-white">
        <Background />
        <TopBar />

        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-12 lg:max-w-[1200px] xl:max-w-[1400px]">
          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/80 backdrop-blur-xl sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-100">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Subscription
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              You&apos;re all set.
            </h1>
            <p className="mt-3 text-sm text-white/75">
              Thanks for upgrading to Pro. You now have full access!
            </p>

            {sessionLabel && (
              <p className="mt-3 text-[0.7rem] text-white/40 break-all">
                Stripe session ID: <span className="font-mono">{sessionLabel}</span>
              </p>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
              <Link
                href="/account"
                className="inline-flex justify-center rounded-2xl bg-gradient-to-r from-cyan-500/90 to-blue-500/90 px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-500 hover:to-blue-500"
              >
                Go to account
              </Link>

              <Link
                href="/"
                className="inline-flex justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-xs font-semibold text-white/90 transition hover:bg-white/10"
              >
                Start revising
              </Link>
            </div>

            <p className="mt-6 text-[0.7rem] text-white/50">
              If your access doesn&apos;t unlock in a minute, refresh your account page.
            </p>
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
