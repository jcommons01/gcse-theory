import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMemo } from "react";
import { mathsTopics } from "@/lib/mathsTopics";
import { mathsQuestions } from "@/lib/questions/maths";
import Quiz from "@/components/Quiz";

type Accent = {
  pill: string;
};

const mathsAccent: Accent = {
  pill: "bg-sky-500/15 text-sky-100 border-sky-400/30",
};

const ALLOWED = [5, 10, 15, 20, 30] as const;

export default function MathsSubtopicPage() {
  const router = useRouter();
  const topicSlug = typeof router.query.topic === "string" ? router.query.topic : "";
  const subSlug = typeof router.query.subtopic === "string" ? router.query.subtopic : "";

  const topic = mathsTopics.find((t) => t.id === topicSlug);
  const subtopic = topic?.subtopics.find((s) => s.id === subSlug);

  const allQuestionsForSubtopic =
    topicSlug && subSlug ? mathsQuestions?.[topicSlug]?.[subSlug] ?? [] : [];

  const totalQuestions = useMemo(() => {
    const available = allQuestionsForSubtopic.length;

    const raw = router.query.n;
    const parsed = typeof raw === "string" ? parseInt(raw, 10) : NaN;

    // Default behaviour if n not provided: 30 (or less if fewer exist)
    if (!Number.isFinite(parsed)) {
      return Math.max(1, Math.min(30, available));
    }

    // Only allow your approved values
    const safe = (ALLOWED as readonly number[]).includes(parsed) ? parsed : 30;

    // Clamp to available
    return Math.max(1, Math.min(safe, available));
  }, [router.query.n, allQuestionsForSubtopic.length]);

  if (!router.isReady) {
    return (
      <main className="min-h-screen text-white">
        <Background />
        <TopBar />
        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          <div className="mx-auto max-w-3xl text-center">
            <span
              className={[
                "mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
                mathsAccent.pill,
              ].join(" ")}
            >
              <span className="h-2 w-2 rounded-full bg-white/80" />
              Maths
            </span>
            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Loading…
            </h1>
          </div>
        </div>
      </main>
    );
  }

  if (!topic || !subtopic) {
    return (
      <>
        <Head>
          <title>Maths | GCSE Theory</title>
        </Head>
        <main className="min-h-screen text-white">
          <Background />
          <TopBar />
          <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
            <div className="mx-auto max-w-2xl text-center">
              <span
                className={[
                  "mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
                  mathsAccent.pill,
                ].join(" ")}
              >
                <span className="h-2 w-2 rounded-full bg-white/80" />
                Maths
              </span>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                Subtopic not found
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-white/75">
                That subtopic link doesn’t exist yet. Go back and choose a subtopic.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3">
                <Link
                  href="/?subject=maths"
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  ← Main topics
                </Link>
                <Link
                  href={`/maths/${topicSlug || "number"}`}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  ← Back to topic
                </Link>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>
          {subtopic.title} | {topic.title} | GCSE Theory
        </title>
      </Head>

      <main className="min-h-screen text-white">
        <Background />
        <TopBar />

        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          {/* Hero */}
          <div className="text-center">
            <span
              className={[
                "mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
                mathsAccent.pill,
              ].join(" ")}
            >
              <span className="h-2 w-2 rounded-full bg-white/80" />
              Maths · {topic.title} · {subtopic.title}
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              {subtopic.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-white/80">{subtopic.description}</p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/maths/${topic.id}`}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
              >
                ← Back to {topic.title}
              </Link>

              <Link
                href="/?subject=maths"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
              >
                Main topics
              </Link>
            </div>
          </div>

          {/* Quiz */}
          <div className="mt-10">
            <Quiz allQuestions={allQuestionsForSubtopic} totalQuestions={totalQuestions} />
          </div>
        </div>
      </main>
    </>
  );
}

function TopBar() {
  return (
    <div className="border-b border-white/10 bg-black/10 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:max-w-[1200px] xl:max-w-[1400px]">
        <Link href="/?subject=maths" className="text-lg font-semibold tracking-tight">
          GCSE Theory
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/about"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
          >
            How it works
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            aria-label="Menu"
            onClick={() => {}}
          >
            ☰
          </button>
        </div>
      </div>
    </div>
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
